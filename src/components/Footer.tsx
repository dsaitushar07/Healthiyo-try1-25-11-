export default function Footer() {
  return (
    <footer className="py-5 border-t border-gray-200 bg-gradient-to-r from-blue-700 to-blue-500">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <h3 className="text-xl text-white font-bold">HealthIYO</h3>

        <p className="text-white text-sm mt-4 md:mt-0">
          © {new Date().getFullYear()} HealthIYO. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
