import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "نماد اعتماد سبزفراز",
  robots: { index: false, follow: false },
  verification: {
    other: {
      // کد تأیید مالکیت دامنه در اینماد (از لایه‌ی قدیمی سایت کپی شده)
      enamad: "17737796",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
