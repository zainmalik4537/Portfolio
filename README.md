# Mohammed Ashraf - Portfolio

A modern, responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean and professional UI with dark/light theme toggle
- **Responsive**: Fully responsive design that works on all devices
- **Animations**: Smooth animations and transitions using Framer Motion
- **Interactive**: Dynamic typing text, floating animations, and hover effects
- **Contact Form**: Functional contact form with Formspree integration
- **Performance**: Optimized for fast loading and SEO

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Font Awesome)
- **Form Handling**: Formspree
- **Deployment**: Ready for Vercel/Netlify

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── page.jsx              # Home page
│   ├── layout.jsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.jsx           # Navigation component
│   ├── Hero.jsx             # Hero section
│   ├── About.jsx            # About section
│   ├── Skills.jsx           # Skills section
│   ├── Projects.jsx         # Projects section
│   ├── ProjectCard.jsx      # Individual project card
│   ├── Contact.jsx          # Contact section
│   ├── Footer.jsx           # Footer component
│   ├── ThemeToggle.jsx      # Dark/light theme toggle
│   └── TypingText.jsx       # Animated typing text
├── data/
│   └── projects.js          # Projects data
├── public/
│   ├── resume.pdf           # Resume file
│   ├── profile.jpg          # Profile image
│   └── projects/            # Project images
├── package.json
├── tailwind.config.js
└── next.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/zainmalik4537/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information
1. Update personal details in `components/Hero.jsx`
2. Modify contact information in `components/Contact.jsx`
3. Edit about section in `components/About.jsx`

### Projects
1. Update project data in `data/projects.js`
2. Add project images to `public/projects/`
3. Update GitHub repository links

### Resume & Profile
1. Replace `public/resume.pdf` with your resume
2. Replace `public/profile.jpg` with your profile image

### Contact Form
1. Sign up at [Formspree](https://formspree.io/)
2. Update the endpoint in `components/Contact.jsx`

## 🎨 Customization Options

### Colors
Update colors in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',    // Change primary color
      secondary: '#1E40AF',  // Change secondary color
    },
  },
}
```

### Animations
Modify animations in `app/globals.css` or component files.

## 📱 Sections

1. **Hero**: Introduction with animated typing text
2. **About**: Personal information and key traits
3. **Skills**: Technical skills with animated progress bars
4. **Projects**: Showcase of projects with links
5. **Contact**: Contact form and social links
6. **Footer**: Copyright and tech stack info

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

## 📊 Performance Features

- Image optimization with Next.js Image component
- Font preloading for better performance
- CSS optimization with Tailwind CSS
- Smooth scrolling and animations
- SEO optimized with proper meta tags

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: mdashraf6366304665@gmail.com
- **LinkedIn**: [Md Ashraf](https://www.linkedin.com/in/md-ashraf-2aa5b7315)
- **GitHub**: [zainmalik4537](https://github.com/zainmalik4537)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- React Icons for the icon library

---

⭐ Star this repository if you found it helpful!