"use server";

export async function login(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { createClient } = await import('@/utils/supabase/server')
    const supabase = await createClient()

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    return { error: error?.message }
}

export async function register(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { createClient } = await import('@/utils/supabase/server')
    const supabase = await createClient()

    const { error } = await supabase.auth.signUp({
        email,
        password,
    })

    return { error: error?.message }
}

export async function resetPassword(formData: FormData) {
    const email = formData.get('email') as string

    const { createClient } = await import('@/utils/supabase/server')
    const supabase = await createClient()

    const { error } = await supabase.auth.resetPasswordForEmail(email)

    return { error: error?.message }
}

export async function logout() {
    const { createClient } = await import('@/utils/supabase/server')
    const supabase = await createClient()

    await supabase.auth.signOut()
}
