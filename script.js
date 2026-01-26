document.addEventListener('DOMContentLoaded', () => {
    const inputName = document.getElementById('guest-name');
    const clearBtn = document.getElementById('clear-name');
    const btnWhatsapp = document.getElementById('btn-whatsapp');

    const BASE_URL = 'https://asarez.my.id/';

    const generateMessage = (name) => {
        const encodedName = encodeURIComponent(name);
        const invitationUrl = `${BASE_URL}?to=${encodedName}`;
        return `Kepada Yth.\nBapak/Ibu/Saudara/i\n*${name}*\n\n_Assalamualaikum Warahmatullahi Wabarakaatuh_\nDengan memohon rahmat dan ridho Allah SWT, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami :\n\n🧕🏻Nurkhasanah\n\ndengan\n\n🤵🏻 Reza Fauzi Baharsyah\n\n*Untuk informasi detail mengenai acara, silahkan kunjungi link dibawah ini:*\n\n${invitationUrl}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu. Atas kehadiran dan doa restunya kami ucapkan terima kasih.\n_Wassalamualaikum Warahmatullahi Wabarakaatuh_\n\nHormat kami,\n*Assa & Reza*`;
    };

    // Clear Button Logic
    const toggleClearBtn = () => {
        if (inputName.value.length > 0) {
            clearBtn.classList.add('visible');
        } else {
            clearBtn.classList.remove('visible');
        }
    };

    inputName.addEventListener('input', toggleClearBtn);

    clearBtn.addEventListener('click', () => {
        inputName.value = '';
        toggleClearBtn();
        inputName.focus();
    });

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

    // Instagram logic
    const btnInstagram = document.getElementById('btn-instagram');
    btnInstagram.addEventListener('click', async () => {
        const name = inputName.value.trim();
        if (!name) {
            alert('Silakan isi nama tamu terlebih dahulu.');
            return;
        }

        const message = generateMessage(name);

        // Strip * and _ specifically for Instagram because it doesn't parse them as bold/italic
        const cleanMessage = message.replace(/[*_]/g, '');

        const isAndroid = /Android/i.test(navigator.userAgent);
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (navigator.share) {
            try {
                await navigator.share({
                    text: cleanMessage
                });
            } catch (err) {
                console.error('Error sharing:', err);
                if (err.name !== 'AbortError') handleFallback(cleanMessage, isAndroid, isMobile);
            }
        } else {
            handleFallback(cleanMessage, isAndroid, isMobile);
        }
    });

    function handleFallback(message, isAndroid, isMobile) {
        const promptMsg = isMobile
            ? 'Browser ini tidak mengizinkan buka Instagram otomatis. Salin pesan dan buka Instagram manual?'
            : 'Fitur ini dioptimalkan untuk mobile. Salin pesan dan buka Instagram?';

        if (confirm(promptMsg)) {
            copyToClipboard(message);
            if (!isMobile) {
                window.open('https://www.instagram.com/direct/inbox/', '_blank');
            }
        }
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Pesan disalin! Silakan tempel di Instagram.');
        }).catch(err => {
            const textArea = document.createElement("textarea");
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Pesan disalin! Silakan tempel di Instagram.');
        });
    }
});
