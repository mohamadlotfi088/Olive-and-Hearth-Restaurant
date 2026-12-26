export default function ComingSoon({ title }: { title: string }) {
  return (
    <section className="py-24 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-4 text-gray-500">Coming soon</p>
    </section>
  );
}
