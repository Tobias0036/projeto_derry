/**
 * Notifications helper for Shalumoplaces
 */
function showToast(message, type) {
  type = type || 'success';
  if (typeof Swal !== 'undefined') {
    Swal.fire({
      icon: type,
      text: message,
      toast: true,
      position: 'top-end',
      timer: 3000,
      showConfirmButton: false
    });
  } else {
    alert(message);
  }
}
