import Antrian from "../models/antrian.js";
import moment from "moment";

export const tambahAntrian = async (req, res) => {
  try {
    const {
      nama,
      noHp,
      platNomor,
      jenisMobil,
      tanggalServis,
      keterangan = "",
      lokasi = "Tunas Toyota Cimone",
      oli
    } = req.body;

    if (!nama || !noHp || !platNomor || !jenisMobil || !tanggalServis || !oli) {
      return res.status(400).json({ message: "Semua field wajib diisi termasuk jenis oli!" });
    }

    const validOli = ['synthetic', 'full synthtic', 'gold'];
    if (!validOli.includes(oli)) {
      return res.status(400).json({ message: "Jenis oli tidak valid!" });
    }

    const servisDate = moment(tanggalServis).startOf("day").toDate();
    const startOfDay = moment(servisDate).startOf("day").toDate();
    const endOfDay = moment(servisDate).endOf("day").toDate();

    const jumlahAntrianHariIni = await Antrian.countDocuments({
      tanggalServis: { $gte: startOfDay, $lte: endOfDay }
    });

    const nomorAntrian = jumlahAntrianHariIni + 1;

    const antrianBaru = new Antrian({
      nama,
      noHp,
      platNomor: platNomor.toUpperCase(),
      jenisMobil,
      tanggalServis: servisDate,
      keterangan,
      nomorAntrian,
      lokasi,
      oli
    });

    await antrianBaru.save();

    return res.status(201).json({
      message: "Antrian berhasil ditambahkan",
      data: antrianBaru
    });

  } catch (error) {
    console.error("Error tambah antrian:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan pada server",
      error: error.message
    });
  }
};

export const editAntrian = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['menunggu', 'selesai', 'sudah diambil'].includes(status)) {
            return res.status(400).json({ message: 'Status tidak valid' });
        }

        const antrian = await Antrian.findById(id);
        if (!antrian) {
            return res.status(404).json({ message: 'Data antrian tidak ditemukan' });
        }

        antrian.status = status;
        await antrian.save();

        if (status === 'selesai') {
            return res.status(200).json({
                message: 'Status berhasil diubah menjadi selesai',
                data: {
                    status: antrian.status,
                    nama: antrian.nama,
                    noHp: antrian.noHp,
                    platNomor: antrian.platNomor,
                },
            });
        }

        return res.status(200).json({ message: 'Status berhasil diperbarui' });

    } catch (error) {
        return res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

export const getAntrianByNomor = async (req, res) => {
  try {
    const { nomorAntrian } = req.params;
    const { tanggalServis } = req.query;

    if (!tanggalServis) {
      return res.status(400).json({
        message: "tanggal servis wajib diisi"
      });
    }

    const startOfDay = moment(tanggalServis).startOf("day").toDate();
    const endOfDay = moment(tanggalServis).endOf("day").toDate();

    const antrian = await Antrian.findOne({
      nomorAntrian: Number(nomorAntrian),
      tanggalServis: { $gte: startOfDay, $lte: endOfDay }
    });

    if (!antrian) {
      return res.status(404).json({ message: "Antrian tidak ditemukan pada tanggal tersebut" });
    }

    return res.status(200).json({
      nomorAntrian: antrian.nomorAntrian,
      platNomor: antrian.platNomor,
      lokasi: antrian.lokasi,
      status: antrian.status
    });

  } catch (error) {
    return res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};

export const getAntrianHariIni = async (req, res) => {
  try {
    const today = moment().startOf("day").toDate();
    const endOfToday = moment().endOf("day").toDate();
    const { status } = req.query;

    // Filter berdasarkan tanggal (dan status jika diberikan)
    const filter = {
      tanggalServis: { $gte: today, $lte: endOfToday }
    };
    if (status) {
      filter.status = status;
    }

    // Ambil data antrian hari ini, hanya field tertentu
    const antrianHariIni = await Antrian.find(filter)
      .sort({ nomorAntrian: 1 })
      .select("nama nomorAntrian noHp status platNomor");

    // Hitung total tiap status
    const [menunggu, selesai, sudahDiambil] = await Promise.all([
      Antrian.countDocuments({ tanggalServis: { $gte: today, $lte: endOfToday }, status: "menunggu" }),
      Antrian.countDocuments({ tanggalServis: { $gte: today, $lte: endOfToday }, status: "selesai" }),
      Antrian.countDocuments({ tanggalServis: { $gte: today, $lte: endOfToday }, status: "sudah diambil" }),
    ]);

    return res.status(200).json({
      message: "Daftar antrian untuk hari ini",
      filterStatus: status || "semua",
      total: antrianHariIni.length,
      summary: {
        menunggu,
        selesai,
        sudahDiambil,
      },
      data: antrianHariIni
    });

  } catch (error) {
    console.error("Error getAntrianHariIni:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};

export const hapusAntrian = async (req, res) => {
  try {
    const { id } = req.params;

    const antrian = await Antrian.findById(id);
    if (!antrian) {
      return res.status(404).json({ message: "Data antrian tidak ditemukan" });
    }

    await Antrian.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Data antrian berhasil dihapus",
      data: {
        id: antrian._id,
        nama: antrian.nama,
        nomorAntrian: antrian.nomorAntrian,
        tanggalServis: antrian.tanggalServis,
      },
    });
  } catch (error) {
    console.error("Error hapusAntrian:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan pada server",
      error: error.message,
    });
  }
};

export const getAntrianByTanggal = async (req, res) => {
  try {
    const { tanggal } = req.query;

    if (!tanggal) {
      return res.status(400).json({
        message: "Tanggal wajib diisi dalam format Date (ISO string)"
      });
    }

    const parsedDate = new Date(tanggal);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: "Format tanggal tidak valid" });
    }

    const startOfDay = moment(parsedDate).startOf("day").toDate();
    const endOfDay = moment(parsedDate).endOf("day").toDate();

    const antrian = await Antrian.find({
      tanggalServis: { $gte: startOfDay, $lte: endOfDay }
    })
      .sort({ nomorAntrian: 1 })
      .select("nama nomorAntrian noHp status platNomor pengerjaan createdAt");

    return res.status(200).json({
      message: `Daftar antrian untuk tanggal ${moment(parsedDate).format("YYYY-MM-DD")}`,
      total: antrian.length,
      data: antrian
    });

  } catch (error) {
    console.error("Error getAntrianByTanggal:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};

export const editStatusById = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, pengerjaan } = req.body;

    // Validasi status (jika ada)
    if (status && !['menunggu', 'selesai', 'sudah diambil'].includes(status)) {
      return res.status(400).json({ message: "Status tidak valid" });
    }

    // Validasi pengerjaan (jika ada)
    if (pengerjaan && !['putih', 'merah'].includes(pengerjaan)) {
      return res.status(400).json({ message: "Pengerjaan tidak valid" });
    }

    // Cari antrian berdasarkan ID
    const antrian = await Antrian.findById(id);
    if (!antrian) {
      return res.status(404).json({ message: "Data antrian tidak ditemukan" });
    }

    // Update status jika disediakan
    if (status) {
      antrian.status = status;
    }

    // Update pengerjaan jika disediakan
    if (pengerjaan) {
      antrian.pengerjaan = pengerjaan;
    }

    await antrian.save();

    return res.status(200).json({
      message: "Data antrian berhasil diperbarui",
      data: {
        id: antrian._id,
        nama: antrian.nama,
        nomorAntrian: antrian.nomorAntrian,
        platNomor: antrian.platNomor,
        status: antrian.status,
        pengerjaan: antrian.pengerjaan,
        tanggalServis: antrian.tanggalServis,
      }
    });

  } catch (error) {
    console.error("Error editStatusById:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};

export const getAntrianOliHariIni = async (req, res) => {
  try {
    const startOfDay = moment().startOf("day").toDate();
    const endOfDay = moment().endOf("day").toDate();

    const antrianHariIni = await Antrian.find({
      tanggalServis: { $gte: startOfDay, $lte: endOfDay }
    })
      .sort({ nomorAntrian: 1 })
      .select("nomorAntrian platNomor oli status pengerjaan");

    return res.status(200).json({
      message: "Daftar antrian hari ini (dengan oli)",
      total: antrianHariIni.length,
      data: antrianHariIni
    });

  } catch (error) {
    console.error("Error getAntrianOliHariIni:", error);
    return res.status(500).json({
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};