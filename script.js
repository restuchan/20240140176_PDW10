function kirimData() {
    // Mengambil data dari inputan
    var name = document.getElementById("nama").value;
    var memberID = document.getElementById("nim").value;
    var kategori = document.querySelector("input[name=peminatan]:checked").value;
    var angkatan = document.getElementById("angkatan").value;
    var tanggal = document.getElementById("tanggal").value;
    var alamat = document.getElementById("alamat").value;

    // Validasi Sederhana
    if (name == "" || memberID == "" || angkatan == "" || tanggal == "" || alamat == "") {
        alert("Please fill all the forms before submitting!");
        return;
    }

    // Menampilkan Alert sesuai format tugas
    alert(
        "--- F1 MERCHANDISE ORDER SUCCESS ---\n\n" +
        "Name : " + name + "\n" +
        "Member ID : " + memberID + "\n" +
        "Category : " + kategori + "\n" +
        "Membership Year : " + angkatan + "\n" +
        "Order Date : " + tanggal + "\n" +
        "Shipping Address : " + alamat + "\n\n" +
        "Keep Pushing! Race Day is Coming!"
    );

    document.getElementById("f1Form").reset();
}