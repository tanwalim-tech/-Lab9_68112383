document.addEventListener('DOMContentLoaded', function() {
    // ดักจับการส่งฟอร์มติดต่อ
    const contactForm = document.getElementById('contactForm');
    
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('ขอบคุณสำหรับข้อมูล! เราได้รับข้อความของคุณเรียบร้อยแล้ว');
            contactForm.reset();
        });
    }

    // ตัวอย่างการใช้งาน Dropdown เพิ่มเติม (เผื่อไว้)
    var dropdownElementList = [].slice.call(document.querySelectorAll('.dropdown-toggle'))
    var dropdownList = dropdownElementList.map(function (dropdownToggleEl) {
      return new bootstrap.Dropdown(dropdownToggleEl)
    });
}); 