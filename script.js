document.addEventListener('DOMContentLoaded', function() {
    window.qrCode = new QRCodeStyling({
        width: 300,
        height: 300,
        dotsOptions: {
            color: "#4267b2",
            type: "rounded"
        },
        backgroundOptions: {
            color: "#e9ebee",
        }
    });
});

function generateQRCode() {
    const text = document.getElementById("text").value;
    if (text) {
        window.qrCode.update({
            data: text
        });
        document.getElementById("qr-code").innerHTML = "";
        window.qrCode.append(document.getElementById("qr-code"));
    } else {
        alert("Please enter a valid text or URL");
    }
}
