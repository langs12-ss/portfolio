const SUPABASE_URL = 'https://akgaybuddnttojjusxop.supabase.co';
const SUPABASE_KEY = 'sb_publishable_pPHX-kAn5Z99u9YzcM1eNw_UG5ASjt3';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Mengirim...';

    const { error } = await db.from('messages').insert({
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
    });

    if (error) {
        status.textContent = 'Gagal mengirim. Coba lagi.';
        console.error(error);
    } else {
        status.textContent = 'Terima kasih, pesan terkirim!';
        form.reset();
    }
    btn.disabled = false;
});