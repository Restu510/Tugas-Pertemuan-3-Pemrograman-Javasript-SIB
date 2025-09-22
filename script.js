// Array
let produkToko = [
    {id: 1, nama: "Laptop", harga: 7000000, stok: 5},
    {id: 2, nama: "Mouse", harga: 200000, stok: 10},
    {id: 3, nama: "Keyboard", harga: 350000, stok: 7},
    {id: 4, nama: "Monitor", harga: 1280000, stok: 15},
    {id: 5, nama: "RAM 8GB", harga: 250000, stok: 20}
  ];
  
  // Tambah produk
  function tambahProduk() {
    const nama = document.getElementById("namaProduk").value;
    const harga = parseInt(document.getElementById("hargaProduk").value);
    const stok = parseInt(document.getElementById("stokProduk").value);
  
    if (!nama || isNaN(harga) || isNaN(stok)) {
      alert("Isi semua data produk dengan benar!");
      return;
    }
  
    let idBaru = produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;
    produkToko.push({id: idBaru, nama: nama, harga: harga, stok: stok});
    tampilkanProduk();
  
    document.getElementById("namaProduk").value = "";
    document.getElementById("hargaProduk").value = "";
    document.getElementById("stokProduk").value = "";
  }
  
  // Hapus produk
  function hapusProduk() {
    const id = parseInt(document.getElementById("idHapus").value);
    if (isNaN(id)) {
      alert("Masukkan ID produk yang benar!");
      return;
    }
  
    const panjangAwal = produkToko.length;
    produkToko = produkToko.filter(p => p.id !== id);
  
    if (produkToko.length === panjangAwal) {
      alert("ID tidak ditemukan!");
    } else {
      alert("Produk berhasil dihapus.");
    }
  
    tampilkanProduk();
    document.getElementById("idHapus").value = "";
  }

  // Tampilkan produk
  function tampilkanProduk() {
    const tbody = document.getElementById("tabelProduk");
    tbody.innerHTML = "";
    produkToko.forEach(p => {
      tbody.innerHTML += `
        <tr>
          <td>${p.id}</td>
          <td>${p.nama}</td>
          <td>Rp ${p.harga.toLocaleString()}</td>
          <td>${p.stok}</td>
        </tr>
      `;
    });
  }
  tampilkanProduk();
  