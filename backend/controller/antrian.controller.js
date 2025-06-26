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
      keterangan = ""
    } = req.body;

    if (!nama || !noHp || !platNomor || !jenisMobil || !tanggalServis) {
      return res.status(400).json({ message: "Semua field wajib diisi!" });
    }

    const startOfDay = moment(tanggalServis).startOf("day").toDate();
    const endOfDay = moment(tanggalServis).endOf("day").toDate();

    const jumlahAntrianHariIni = await Antrian.countDocuments({
      tanggalServis: { $gte: startOfDay, $lte: endOfDay }
    });

    const nomorAntrian = jumlahAntrianHariIni + 1;

    const antrianBaru = new Antrian({
      nama,
      noHp,
      platNomor,
      jenisMobil,
      tanggalServis,
      keterangan,
      nomorAntrian,
      userId: req.user._id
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