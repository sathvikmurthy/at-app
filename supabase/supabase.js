import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'
import 'react-native-url-polyfill/auto';

const supabaseUrl = 'https://objbuvuvzmoyxqvcynmm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9iamJ1dnV2em1veXhxdmN5bm1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NjQ2MzYzNzAsImV4cCI6MTk4MDIxMjM3MH0.04MVoqmrU1zHAtJ4z6mzKVjq2PihAvO72mw2j2CACsY'
export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    }
})