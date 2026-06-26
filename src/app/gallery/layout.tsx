export default function GalleryLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode; // @modal slot — null by default, modal when route is intercepted
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
