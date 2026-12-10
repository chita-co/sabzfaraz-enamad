// صفحه‌ی اصلی دامنه‌ی ورسل: نماد اعتماد (با کد کامل) + نمایش خود فروشگاه
// تا تصویر سایتی که اینماد از این دامنه می‌گیرد، همان فروشگاه سبزفراز باشد.
export default function HomePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "Tahoma" }}>
      <div style={{ padding: "8px 0", textAlign: "center", background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
        <a referrerPolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=771198&Code=xJTGAB5Hqaj2vITUvbXueKZ5VdtlPdHk">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img referrerPolicy="origin" src="https://trustseal.enamad.ir/logo.aspx?id=771198&Code=xJTGAB5Hqaj2vITUvbXueKZ5VdtlPdHk" alt="نماد اعتماد الکترونیکی" style={{ height: 80 }} />
        </a>
      </div>
      <iframe src="https://sabzfaraz.ir" title="فروشگاه اینترنتی سبزفراز" style={{ flex: 1, width: "100%", border: 0 }} />
    </div>
  );
}
