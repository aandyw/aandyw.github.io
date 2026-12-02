const NotFound = () => {
  return (
    <div className="not-found-page pointer-events-none fixed inset-0 flex items-center justify-center px-6">
      <div className="pointer-events-auto text-center">
        <h1 className="text-2xl font-bold mb-4">404</h1>
        <p className="text-sm">Oops! Page not found</p>
      </div>
    </div>
  );
};

export default NotFound;
