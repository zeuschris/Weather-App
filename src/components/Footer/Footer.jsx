import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/zeuschris',
      label: 'GitHub',
      color: 'hover:text-gray-900 dark:hover:text-white'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/christophermontes158',
      label: 'LinkedIn',
      color: 'hover:text-blue-600 dark:hover:text-blue-400'
    },
    {
      icon: Mail,
      href: 'mailto:zeuschris123@email.com',
      label: 'Email',
      color: 'hover:text-red-600 dark:hover:text-red-400'
    }
  ];

  return (
    <footer className="mt-auto bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl bg-gray-100 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-200 ${link.color}
                         transition-all duration-300 transform hover:scale-110
                         hover:shadow-lg`}
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-100 text-sm">
            <span>Desarrollado con</span>
            <Heart size={16} className="text-red-500 animate-pulse" fill="currentColor" />
            <span>por</span>
            <a 
              href="https://github.com/zeuschris" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 dark:text-purple-200 
                       hover:underline transition-colors"
            >
              Chris Montes
            </a>
          </div>

          {/* Tech Stack */}
          <p className="text-xs text-gray-500 dark:text-gray-100 text-center">
            React 19.2 • Tailwind CSS • Context API • OpenWeatherMap API
          </p>

          {/* Copyright Year */}
          <p className="text-xs text-gray-500 dark:text-gray-100">
            © {currentYear} Weather Dashboard. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


