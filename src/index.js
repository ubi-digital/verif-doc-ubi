
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Halaman utama website
    if (url.pathname === "/") {
      return env.ASSETS.fetch(request);
    }

    // Pemeriksaan koneksi database
    if (url.pathname === "/api/cek-database") {
      try {
        const result = await env.DB.prepare(
          "SELECT name FROM sqlite_master WHERE type='table'"
        ).all();

        return Response.json({
          sukses: true,
          pesan: "Database UBI berhasil terhubung",
          tabel: result.results
        });
      } catch (error) {
        return Response.json({
          sukses: false,
          pesan: error.message
        }, { status: 500 });
      }
    }

    return new Response("Halaman tidak ditemukan", {
      status: 404
    });
  }
};
