const Animated = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 
                    bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50
                    dark:from-gray-950 dark:via-purple-950/40 dark:to-gray-950">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/30 dark:bg-purple-500/10 
                    rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/30 dark:bg-blue-500/10 
                    rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                    w-64 h-64 bg-pink-300/20 dark:bg-pink-500/10 
                    rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
    </div>
  )
}

export default Animated
