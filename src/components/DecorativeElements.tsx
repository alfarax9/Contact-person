const DecorativeElements = () => {
  return (
    <>
      {/* Top Right Decorative Shape */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 -right-48 w-96 h-96 bg-gradient-to-bl from-red-200/30 to-transparent rounded-full animate-float"></div>
      </div>

      {/* Bottom Left Decorative Shape */}
      <div className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-red-200/20 to-transparent rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Geometric Shapes */}
      <div className="absolute top-20 left-10 w-8 h-8 pointer-events-none hidden lg:block">
        <div className="w-full h-full bg-red-600/30 rotate-45 animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="absolute bottom-32 right-16 w-6 h-6 pointer-events-none hidden lg:block">
        <div className="w-full h-full bg-red-600/40 rotate-12 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="absolute top-1/3 left-4 w-4 h-4 pointer-events-none hidden lg:block">
        <div className="w-full h-full bg-red-600/25 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
    </>
  );
};

export default DecorativeElements;