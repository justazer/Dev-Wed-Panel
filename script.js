document.addEventListener('DOMContentLoaded', () => {
    const inputName = document.getElementById('guest-name');
    const btnWhatsapp = document.getElementById('btn-whatsapp');

    const BASE_URL = 'https://asarez.my.id/';

    const generateMessage = (name) => {
        const encodedName = encodeURIComponent(name);
        const invitationUrl = `${BASE_URL}?to=${encodedName}`;
        return `Kepada Yth.\nBapak/Ibu/Saudara/i\n*${name}*\n\n_Assalamualaikum Warahmatullahi Wabarakaatuh_\nDengan memohon rahmat dan ridho Allah SWT, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami :\n\n🧕🏻Nurkhasanah\n\ndengan\n\n🤵🏻 Reza Fauzi Baharsyah\n\n*Untuk informasi detail mengenai acara, silahkan kunjungi link dibawah ini:*\n\n${invitationUrl}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu. Atas kehadiran dan doa restunya kami ucapkan terima kasih.\n_Wassalamualaikum Warahmatullahi Wabarakaatuh_\n\nHormat kami,\n*Assa & Reza*`;
    };

    // WhatsApp logic
    btnWhatsapp.addEventListener('click', () => {
        const name = inputName.value.trim();
        if (!name) {
            alert('Silakan isi nama tamu terlebih dahulu.');
            return;
        }

        const message = generateMessage(name);
        const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
    });
});
