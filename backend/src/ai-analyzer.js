function analyzePackage(pkg) {
  const name = (pkg.package_name || pkg.name || "").toLowerCase();

  let is_mencurigakan = false;
  let severity = "low";
  let reason = "Paket terlihat normal";

  // 🔥 RULE 1: Budget besar
  if (pkg.budget > 150000000) {
    is_mencurigakan = true;
    severity = "high";
    reason = "Budget terlalu besar untuk jenis pekerjaan";
  }

  // 🔥 RULE 2: ATK
  if (name.includes("atk")) {
    is_mencurigakan = true;
    severity = "med";
    reason = "Pengadaan ATK berpotensi pemborosan";
  }

  // 🔥 RULE 3: Konsultansi
  if (name.includes("konsultansi")) {
    severity = "med";
    reason = "Jasa konsultansi sering tidak transparan";
  }

  return {
    is_mencurigakan,
    severity,
    reason,
  };
}

module.exports = { analyzePackage };