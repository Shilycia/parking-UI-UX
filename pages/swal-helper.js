/* --- Soul Parking — SweetAlert2 Custom Confirmation Card Dialogs --- */

window.SPAlert = {
    // --- Konfirmasi Hapus Data (Tema Danger / Merah) ---
    confirmDelete(title = 'Konfirmasi Hapus Data', text = 'Data yang dihapus tidak dapat dipulihkan kembali.') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#64748b',
            confirmButtonText: '<i class="fa-solid fa-trash-can me-1"></i> Ya, Hapus Data',
            cancelButtonText: 'Batal',
            reverseButtons: true,
            customClass: {
                popup: 'sp-swal-popup'
            }
        });
    },

    // --- Konfirmasi Simpan / Update Data (Tema Brand Orange) ---
    confirmSave(title = 'Simpan Perubahan?', text = 'Pastikan seluruh informasi yang Anda masukkan sudah benar.') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#f97316',
            cancelButtonColor: '#64748b',
            confirmButtonText: '<i class="fa-solid fa-check me-1"></i> Ya, Simpan',
            cancelButtonText: 'Batal',
            reverseButtons: true,
            customClass: {
                popup: 'sp-swal-popup'
            }
        });
    },

    // --- Konfirmasi Aksi Kustom (Approve, Reject, Status Toggle, dll.) ---
    confirmAction(title, text, confirmText = 'Ya, Lanjutkan', confirmColor = '#f97316', icon = 'question') {
        return Swal.fire({
            title: title,
            text: text,
            icon: icon,
            showCancelButton: true,
            confirmButtonColor: confirmColor,
            cancelButtonColor: '#64748b',
            confirmButtonText: confirmText,
            cancelButtonText: 'Batal',
            reverseButtons: true,
            customClass: {
                popup: 'sp-swal-popup'
            }
        });
    }
};
