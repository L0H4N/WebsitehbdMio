// ฟังก์ชันสลับหน้า
function nav(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// ระบบรหัสผ่าน PIN
let currentPin = "";
const correctPin = "040307"; // Password

function pressPin(num) {
    if (currentPin.length < 6) {
        currentPin += num;
        updateDisplay();
        
        // ตรวจสอบเมื่อกดครบ 6 ตัว
        if (currentPin === correctPin) {
            setTimeout(() => {
                window.open('page02.html', '_blank');
            }, 300);
        } else if (currentPin.length === 6) {
            setTimeout(() => {
                alert("รหัสผิด ลองใหม่นะ!!");
                clearAll();
            }, 300);
        }
    }
}

// ลบทีละตัว (Backspace)
function deletePin() {
    if (currentPin.length > 0) {
        currentPin = currentPin.slice(0, -1);
        updateDisplay();
    }
}

// ล้างทั้งหมด
function clearAll() {
    currentPin = "";
    updateDisplay();
}

// อัปเดตตัวเลขบนหน้าจอ
function updateDisplay() {
    let display = currentPin.padEnd(6, "_");
    document.getElementById('pinDisplay').innerText = display.split('').join(' ');
}