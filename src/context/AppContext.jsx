import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DESTINATIONS, MEDIA, withBase } from '../data/destinations';
import { TRANSLATIONS } from '../data/translations';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const STORAGE_KEY = 'data_dalaguete_state_v1';

const DEFAULT_DEMO_USER = {
  id: 'demo-user-marco',
  full_name: 'Marco Reyes',
  email: 'marco.reyes@example.com',
  avatar_url: MEDIA.sampleAvatar,
  preferred_language: 'English',
  theme_preference: 'light',
  created_at: '2026-01-14T08:00:00Z',
  notifications: {
    accountEmails: true,
    itineraryReminders: true,
    tourismUpdates: false,
    productAnnouncements: false,
  },
};

const DEFAULT_ITINERARIES = [
  {
    id: 'itin-weekend-highland',
    name: 'Weekend Highland & Spring Escape',
    travel_date: '2026-12-19',
    description: 'A relaxed highland ridge and coastal spring plan across Dalaguete.',
    notes: 'Bring water and a light jacket for the highland ridge.',
    cover_image: MEDIA.osmenaPeak,
    updated_at: '2 days ago',
    destination_ids: ['dest-osmena-peak', 'dest-mantalongon-highlands', 'dest-obong-spring'],
  },
  {
    id: 'itin-heritage-coast',
    name: 'Dalaguete Heritage & Coast',
    travel_date: '',
    description: 'Historic coral-stone town center paired with calm coastal air.',
    notes: 'Start early at San Guillermo Church before heading north to Casay.',
    cover_image: MEDIA.beachPark,
    updated_at: 'Last week',
    destination_ids: ['dest-san-guillermo', 'dest-beach-park'],
  },
];

const DEFAULT_REVIEWS = [
  {
    id: 'rev-demo-1',
    user_id: 'demo-user-marco',
    destination_id: 'dest-obong-spring',
    author_name: 'Marco Reyes',
    author_avatar: MEDIA.sampleAvatar,
    rating: 5,
    comment:
      'Cool, clear freshwater right next to the coast. The shade from the old trees makes it an ideal stop after exploring Mantalongon.',
    photo_url: MEDIA.obongSpring,
    created_at: '2026-12-05T09:30:00Z',
  },
];

const DEFAULT_ACTIVITY = [
  {
    id: 'act-1',
    icon: 'favorite',
    text: 'Added Osmeña Peak to favorites',
    time: '2 hours ago',
  },
  {
    id: 'act-2',
    icon: 'event_note',
    text: 'Created a travel itinerary for Dalaguete',
    time: 'Yesterday',
  },
  {
    id: 'act-3',
    icon: 'rate_review',
    text: 'Submitted a review for Obong Spring',
    time: '3 days ago',
  },
  {
    id: 'act-4',
    icon: 'emoji_events',
    text: 'Completed an exploration challenge',
    time: 'Last week',
  },
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const saved = useMemo(() => loadSavedState(), []);

  const [destinations, setDestinations] = useState(DESTINATIONS);
  const [user, setUser] = useState(saved?.user ?? DEFAULT_DEMO_USER);
  const [language, setLanguageState] = useState(saved?.language ?? 'English');
  const [theme, setThemeState] = useState(saved?.theme ?? 'light');
  const [favorites, setFavorites] = useState(
    saved?.favorites ?? [
      'dest-osmena-peak',
      'dest-obong-spring',
      'dest-beach-park',
      'dest-san-guillermo',
    ]
  );
  const [itineraries, setItineraries] = useState(saved?.itineraries ?? DEFAULT_ITINERARIES);
  const [reviews, setReviews] = useState(saved?.reviews ?? DEFAULT_REVIEWS);
  const [checkins, setCheckins] = useState(
    saved?.checkins ?? ['dest-osmena-peak', 'dest-obong-spring', 'dest-san-guillermo']
  );
  const [activities, setActivities] = useState(saved?.activities ?? DEFAULT_ACTIVITY);
  const [toasts, setToasts] = useState([]);
  const [authLoading, setAuthLoading] = useState(false);

  // Persist local state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          language,
          theme,
          favorites,
          itineraries,
          reviews,
          checkins,
          activities,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [user, language, theme, favorites, itineraries, reviews, checkins, activities]);

  // Apply theme preference to <html>
  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode) => {
      if (mode === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    if (theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      apply(mq.matches ? 'dark' : 'light');
      const handler = (e) => apply(e.matches ? 'dark' : 'light');
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    apply(theme);
  }, [theme]);

  // Live Supabase bootstrap when configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;

    async function hydrateFromSupabase() {
      // Load destinations from PostgreSQL if seeded
      const { data: destData } = await supabase
        .from('destinations')
        .select('*')
        .order('name', { ascending: true });
      if (mounted && destData && destData.length > 0) {
        setDestinations(
          destData.map((d) => ({
            ...d,
            image_url: withBase(d.image_url),
            highlights: Array.isArray(d.highlights) && d.highlights.length ? d.highlights : DESTINATIONS[0].highlights,
            things_to_do: Array.isArray(d.things_to_do) && d.things_to_do.length ? d.things_to_do : DESTINATIONS[0].things_to_do,
            gallery: (Array.isArray(d.gallery) && d.gallery.length ? d.gallery : [d.image_url]).map(withBase),
          }))
        );
      }

      // Load reviews
      const { data: reviewData } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });
      if (mounted && reviewData) {
        setReviews(reviewData);
      }

      // Check auth session
      const { data: sessionData } = await supabase.auth.getSession();
      if (mounted && sessionData?.session?.user) {
        await loadSupabaseUserData(sessionData.session.user);
      } else if (mounted) {
        setUser(null);
      }
    }

    async function loadSupabaseUserData(authUser) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      const mergedUser = profile || {
        id: authUser.id,
        full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Traveler',
        email: authUser.email,
        avatar_url: authUser.user_metadata?.avatar_url || null,
        preferred_language: 'English',
        theme_preference: 'light',
        created_at: authUser.created_at,
        notifications: DEFAULT_DEMO_USER.notifications,
      };
      setUser(mergedUser);
      if (mergedUser.preferred_language) setLanguageState(mergedUser.preferred_language);
      if (mergedUser.theme_preference) setThemeState(mergedUser.theme_preference);

      const { data: favs } = await supabase
        .from('favorites')
        .select('destination_id')
        .eq('user_id', authUser.id);
      if (favs) setFavorites(favs.map((f) => f.destination_id));

      const { data: itins } = await supabase
        .from('itineraries')
        .select('*, itinerary_items(destination_id, position)')
        .eq('user_id', authUser.id)
        .order('updated_at', { ascending: false });
      if (itins) {
        setItineraries(
          itins.map((it) => ({
            ...it,
            destination_ids: (it.itinerary_items || [])
              .sort((a, b) => a.position - b.position)
              .map((item) => item.destination_id),
          }))
        );
      }

      const { data: chks } = await supabase
        .from('challenge_checkins')
        .select('destination_id')
        .eq('user_id', authUser.id);
      if (chks) setCheckins(chks.map((c) => c.destination_id));
    }

    hydrateFromSupabase();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadSupabaseUserData(session.user);
      } else {
        setUser(null);
        setFavorites([]);
        setItineraries([]);
        setCheckins([]);
      }
    });

    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const showToast = (message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const pushActivity = (icon, text) => {
    setActivities((prev) => [
      { id: `act-${Date.now()}`, icon, text, time: 'Just now' },
      ...prev.slice(0, 14),
    ]);
  };

  const t = (key) => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.English;
    return dict[key] || TRANSLATIONS.English[key] || key;
  };

  const setLanguage = async (nextLang) => {
    setLanguageState(nextLang);
    if (user) {
      setUser((prev) => (prev ? { ...prev, preferred_language: nextLang } : prev));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('profiles').update({ preferred_language: nextLang }).eq('id', user.id);
      }
    }
  };

  const setTheme = async (nextTheme) => {
    setThemeState(nextTheme);
    if (user) {
      setUser((prev) => (prev ? { ...prev, theme_preference: nextTheme } : prev));
      if (isSupabaseConfigured && supabase) {
        await supabase.from('profiles').update({ theme_preference: nextTheme }).eq('id', user.id);
      }
    }
  };

  // Auth Actions
  const signIn = async ({ email, password }) => {
    setAuthLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { error: error.message };
        return { error: null };
      }
      await new Promise((r) => setTimeout(r, 500));
      const existingName =
        email.toLowerCase() === DEFAULT_DEMO_USER.email
          ? DEFAULT_DEMO_USER.full_name
          : email
              .split('@')[0]
              .replace(/[._-]/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase());
      setUser({
        ...DEFAULT_DEMO_USER,
        email,
        full_name: existingName,
      });
      showToast('Signed in successfully. Welcome back to D.A.T.A.!');
      return { error: null };
    } finally {
      setAuthLoading(false);
    }
  };

  const signUp = async ({ fullName, email, password, preferredLanguage }) => {
    setAuthLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, preferred_language: preferredLanguage },
          },
        });
        if (error) return { error: error.message };
        return { error: null };
      }
      await new Promise((r) => setTimeout(r, 600));
      setUser({
        ...DEFAULT_DEMO_USER,
        id: `demo-user-${Date.now()}`,
        full_name: fullName,
        email,
        preferred_language: preferredLanguage || 'English',
        created_at: new Date().toISOString(),
      });
      if (preferredLanguage) setLanguageState(preferredLanguage);
      pushActivity('person_add', 'Created your D.A.T.A. traveler account');
      return { error: null };
    } finally {
      setAuthLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      if (error) showToast(error.message, 'error');
      return;
    }
    setUser(DEFAULT_DEMO_USER);
    showToast('Signed in with Demo Google Account (Marco Reyes).');
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    showToast('You have been signed out.');
  };

  const requestPasswordReset = async (email) => {
    setAuthLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return { error: error.message };
        return { error: null };
      }
      await new Promise((r) => setTimeout(r, 500));
      return { error: null };
    } finally {
      setAuthLoading(false);
    }
  };

  const updatePassword = async (newPassword) => {
    setAuthLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) return { error: error.message };
        return { error: null };
      }
      await new Promise((r) => setTimeout(r, 500));
      return { error: null };
    } finally {
      setAuthLoading(false);
    }
  };

  // Profile Updates & Avatar Upload (Supabase Storage or local Data URL)
  const updateProfile = async (updates) => {
    if (!user) return { error: 'Not signed in' };
    const nextUser = { ...user, ...updates };
    setUser(nextUser);
    if (updates.preferred_language) setLanguageState(updates.preferred_language);
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: nextUser.full_name,
          preferred_language: nextUser.preferred_language,
          avatar_url: nextUser.avatar_url,
          notifications: nextUser.notifications,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
      if (error) return { error: error.message };
    }
    showToast('Settings saved successfully.');
    return { error: null };
  };

  const uploadAvatar = async (file) => {
    if (!user || !file) return { error: 'Missing file' };
    if (isSupabaseConfigured && supabase) {
      const ext = file.name.split('.').pop();
      const filePath = `${user.id}/avatar-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });
      if (uploadError) return { error: uploadError.message };
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      await updateProfile({ avatar_url: data.publicUrl });
      return { error: null, url: data.publicUrl };
    }
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    await updateProfile({ avatar_url: dataUrl });
    return { error: null, url: dataUrl };
  };

  const deleteAccount = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setFavorites([]);
    setItineraries([]);
    setCheckins([]);
    showToast('Your account has been removed from this session.');
  };

  // Favorites
  const toggleFavorite = async (destinationId) => {
    const dest = destinations.find((d) => d.id === destinationId);
    const exists = favorites.includes(destinationId);

    if (exists) {
      setFavorites((prev) => prev.filter((id) => id !== destinationId));
      if (isSupabaseConfigured && supabase && user) {
        await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('destination_id', destinationId);
      }
      showToast('Destination removed from your favorites.');
      return false;
    }

    setFavorites((prev) => [destinationId, ...prev]);
    if (isSupabaseConfigured && supabase && user) {
      await supabase.from('favorites').insert({
        user_id: user.id,
        destination_id: destinationId,
      });
    }
    if (dest) pushActivity('favorite', `Added ${dest.name} to favorites`);
    showToast(`Saved ${dest?.name || 'destination'} to favorites.`);
    return true;
  };

  // Itineraries
  const createItinerary = async ({ name, travelDate, description, notes }) => {
    const newItin = {
      id: `itin-${Date.now()}`,
      name: name.trim(),
      travel_date: travelDate || '',
      description: description?.trim() || 'Custom Dalaguete travel plan.',
      notes: notes?.trim() || '',
      cover_image: MEDIA.heroPanorama,
      updated_at: 'Just now',
      destination_ids: [],
    };

    if (isSupabaseConfigured && supabase && user) {
      const { data, error } = await supabase
        .from('itineraries')
        .insert({
          user_id: user.id,
          name: newItin.name,
          travel_date: newItin.travel_date || null,
          description: newItin.description,
          notes: newItin.notes,
          cover_image: newItin.cover_image,
        })
        .select()
        .single();
      if (!error && data) {
        newItin.id = data.id;
      }
    }

    setItineraries((prev) => [newItin, ...prev]);
    pushActivity('event_note', `Created itinerary "${newItin.name}"`);
    showToast(`Created itinerary "${newItin.name}".`);
    return newItin;
  };

  const updateItinerary = async (id, updates) => {
    setItineraries((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...updates, updated_at: 'Just now' } : it))
    );
    if (isSupabaseConfigured && supabase && user) {
      await supabase
        .from('itineraries')
        .update({
          name: updates.name,
          travel_date: updates.travel_date || null,
          description: updates.description,
          notes: updates.notes,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);
    }
    showToast('Itinerary updated.');
  };

  const deleteItinerary = async (id) => {
    setItineraries((prev) => prev.filter((it) => it.id !== id));
    if (isSupabaseConfigured && supabase && user) {
      await supabase.from('itineraries').delete().eq('id', id);
    }
    showToast('Itinerary deleted.');
  };

  const addDestinationToItinerary = async (itineraryId, destinationId) => {
    const dest = destinations.find((d) => d.id === destinationId);
    let alreadyAdded = false;
    setItineraries((prev) =>
      prev.map((it) => {
        if (it.id !== itineraryId) return it;
        if (it.destination_ids.includes(destinationId)) {
          alreadyAdded = true;
          return it;
        }
        return {
          ...it,
          cover_image: it.destination_ids.length === 0 && dest ? dest.image_url : it.cover_image,
          destination_ids: [...it.destination_ids, destinationId],
          updated_at: 'Just now',
        };
      })
    );
    if (alreadyAdded) {
      showToast(`${dest?.name || 'Destination'} is already in this itinerary.`, 'info');
      return;
    }
    if (isSupabaseConfigured && supabase && user) {
      const target = itineraries.find((it) => it.id === itineraryId);
      await supabase.from('itinerary_items').insert({
        itinerary_id: itineraryId,
        destination_id: destinationId,
        position: target ? target.destination_ids.length : 0,
      });
    }
    showToast(`Added ${dest?.name || 'destination'} to itinerary.`);
  };

  const removeDestinationFromItinerary = async (itineraryId, destinationId) => {
    setItineraries((prev) =>
      prev.map((it) =>
        it.id === itineraryId
          ? {
              ...it,
              destination_ids: it.destination_ids.filter((id) => id !== destinationId),
              updated_at: 'Just now',
            }
          : it
      )
    );
    if (isSupabaseConfigured && supabase && user) {
      await supabase
        .from('itinerary_items')
        .delete()
        .eq('itinerary_id', itineraryId)
        .eq('destination_id', destinationId);
    }
    showToast('Destination removed from itinerary.');
  };

  const reorderItineraryDestination = async (itineraryId, index, direction) => {
    setItineraries((prev) =>
      prev.map((it) => {
        if (it.id !== itineraryId) return it;
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= it.destination_ids.length) return it;
        const nextIds = [...it.destination_ids];
        const [moved] = nextIds.splice(index, 1);
        nextIds.splice(targetIndex, 0, moved);
        return { ...it, destination_ids: nextIds, updated_at: 'Just now' };
      })
    );
  };

  // Reviews
  const addReview = async ({ destinationId, rating, comment, photoFile }) => {
    const dest = destinations.find((d) => d.id === destinationId);
    let photoUrl = null;

    if (photoFile) {
      if (isSupabaseConfigured && supabase && user) {
        const ext = photoFile.name.split('.').pop();
        const filePath = `${user.id}/${Date.now()}.${ext}`;
        const { error } = await supabase.storage.from('review-photos').upload(filePath, photoFile);
        if (!error) {
          const { data } = supabase.storage.from('review-photos').getPublicUrl(filePath);
          photoUrl = data.publicUrl;
        }
      } else {
        photoUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(photoFile);
        });
      }
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      user_id: user?.id || 'guest',
      destination_id: destinationId,
      author_name: user?.full_name || 'Guest Traveler',
      author_avatar: user?.avatar_url || MEDIA.sampleAvatar,
      rating,
      comment: comment.trim(),
      photo_url: photoUrl,
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase && user) {
      const { data } = await supabase
        .from('reviews')
        .insert({
          user_id: user.id,
          destination_id: destinationId,
          author_name: newReview.author_name,
          author_avatar: newReview.author_avatar,
          rating: newReview.rating,
          comment: newReview.comment,
          photo_url: newReview.photo_url,
        })
        .select()
        .single();
      if (data) newReview.id = data.id;
    }

    setReviews((prev) => [newReview, ...prev]);
    if (dest) pushActivity('rate_review', `Submitted a review for ${dest.name}`);
    showToast('Thank you! Your review has been published.');
    return newReview;
  };

  const deleteReview = async (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    if (isSupabaseConfigured && supabase && user) {
      await supabase.from('reviews').delete().eq('id', reviewId);
    }
    showToast('Review deleted.');
  };

  // Explore & Play Check-Ins
  const completeCheckin = async (destinationId) => {
    const dest = destinations.find((d) => d.id === destinationId);
    if (!dest) return;
    if (checkins.includes(destinationId)) {
      showToast(`You already checked in at ${dest.name}!`, 'info');
      return;
    }
    setCheckins((prev) => [...prev, destinationId]);
    if (isSupabaseConfigured && supabase && user) {
      await supabase.from('challenge_checkins').insert({
        user_id: user.id,
        destination_id: destinationId,
        points_earned: dest.challenge_points || 50,
      });
    }
    pushActivity('emoji_events', `Checked in at ${dest.name} (+${dest.challenge_points || 50} pts)`);
    showToast(`QR Check-In complete! Earned +${dest.challenge_points || 50} points at ${dest.name}.`);
  };

  const value = {
    isSupabaseConfigured,
    destinations,
    user,
    authLoading,
    language,
    setLanguage,
    theme,
    setTheme,
    t,
    favorites,
    toggleFavorite,
    itineraries,
    createItinerary,
    updateItinerary,
    deleteItinerary,
    addDestinationToItinerary,
    removeDestinationFromItinerary,
    reorderItineraryDestination,
    reviews,
    addReview,
    deleteReview,
    checkins,
    completeCheckin,
    activities,
    toasts,
    showToast,
    dismissToast,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    requestPasswordReset,
    updatePassword,
    updateProfile,
    uploadAvatar,
    deleteAccount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
