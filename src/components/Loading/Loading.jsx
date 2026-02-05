const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="relative">
        <div className="w-24 h-24 rounded-full border-4 border-gray-200 dark:border-gray-700" />
        <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-transparent 
                      border-t-primary-500 dark:border-t-purple-500 
                      animate-spin" />
        <div className="absolute inset-3 w-16 h-16 rounded-full 
                      bg-gradient-to-br from-primary-500/20 to-secondary-500/20
                      dark:from-purple-500/20 dark:to-pink-500/20
                      animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl animate-float">☁️</span>
        </div>
      </div>
      
      <p className="mt-6 text-lg font-medium text-gray-700 dark:text-gray-300 animate-pulse">
        Cargando datos del clima...
      </p>
      
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary-500 dark:bg-purple-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loading;
