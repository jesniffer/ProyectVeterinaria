import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'
const supabaseUrl = 'https://mhjznivjvxzcghimszlf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1oanpuaXZqdnh6Y2doaW1zemxmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4OTQ5MzYsImV4cCI6MjA5MDQ3MDkzNn0.r2ADKE2etNBJwW6fhbv5F50HgMMhbV6I-nPRW0BBa-g'
export const supabase = createClient(supabaseUrl, supabaseKey)
