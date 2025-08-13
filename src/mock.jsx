// Mock data for Akhil Osama's Portfolio Website
import profileImg from './assets/profile.jpg';
import finalcutproLogo from './assets/finalcutprologo.png';
export const mockData = {
  // Personal Information
  personal: {
    name: "Akhil Osama",
    tagline: "Crafting Visuals That Speak Louder Than Words",
    subtitle: "Filmmaker • Video Editor • Creative Director",
    description: "I'm Akhil Osama, a passionate visual content creator based in Hyderabad. I specialize in storytelling through video editing, motion graphics, and photography. Completed B.Tech in IT from CMR Engineering College, I founded Day Dreamer Creations to explore cinematic expression.",
    location: "Hyderabad",
    email: "akhilosma@gmail.com",
    image: profileImg
  },

  // Enhanced Skills data with software logos
  skills: [
    {
      id: 1,
      title: "Adobe Premiere Pro",
      subtitle: "Professional Video Editing",
      category: "editing",
      proficiency: 95,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg",
      color: "#9999FF"
    },
    {
      id: 2,
      title: "Adobe After Effects",
      subtitle: "Motion Graphics & VFX",
      category: "editing",
      proficiency: 90,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg",
      color: "#9999FF"
    },
    {
      id: 3,
      title: "Adobe Photoshop",
      subtitle: "Image Editing & Design",
      category: "design",
      proficiency: 88,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg",
      color: "#31A8FF"
    },
    {
      id: 4,
      title: "Adobe Lightroom",
      subtitle: "Photo Enhancement",
      category: "editing",
      proficiency: 85,
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Adobe_Photoshop_Lightroom_CC_logo.svg",
      color: "#31A8FF"
    },
    {
      id: 5,
      title: "DaVinci Resolve",
      subtitle: "Color Grading & Editing",
      category: "editing",
      proficiency: 80,
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/DaVinci_Resolve_17_logo.svg",
      color: "#FF6B35"
    },
    {
      id: 6,
      title: "Final Cut Pro",
      subtitle: "Video Editing",
      category: "editing",
      proficiency: 75,
      logo: finalcutproLogo ,
      color: "#1B1B1B"
    },
    {
      id: 7,
      title: "Adobe Illustrator",
      subtitle: "Vector Graphics",
      category: "design",
      proficiency: 82,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
      color: "#FF9A00"
    },
    {
      id: 8,
      title: "Canva Pro",
      subtitle: "Quick Design Solutions",
      category: "design",
      proficiency: 90,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
      color: "#00C4CC"
    },
    {
      id: 9,
      title: "Sony Cameras",
      subtitle: "ZV-E10, A7 Series",
      category: "filming",
      proficiency: 88,
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg",
      color: "#000000"
    },
    {
      id: 10,
      title: "YouTube Studio",
      subtitle: "Content Management",
      category: "platforms",
      proficiency: 85,
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
      color: "#FF0000"
    },
    {
      id: 11,
      title: "Instagram Creator",
      subtitle: "Reels & Stories",
      category: "platforms",
      proficiency: 90,
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
      color: "#E4405F"
    },
    {
      id: 12,
      title: "Vimeo",
      subtitle: "Professional Hosting",
      category: "platforms",
      proficiency: 78,
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Vimeo_%282021%29.svg",
      color: "#1AB7EA"
    }
  ],

  // Portfolio projects
  portfolio: [
    {
      id: 1,
      title: "Corporate Brand Film",
      category: "Short Films",
      duration: "3:45",
      thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
      description: "A cinematic brand story showcasing innovation and creativity"
    },
    {
      id: 2,
      title: "Wedding Highlights",
      category: "Video Edits", 
      duration: "5:20",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
      description: "Emotional wedding highlight reel with cinematic grading"
    },
    {
      id: 3,
      title: "Product Photography",
      category: "Photo Edits",
      duration: "Portfolio",
      thumbnail: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=400&fit=crop",
      description: "Professional product shots with creative lighting"
    },
    {
      id: 4,
      title: "Event Coverage",
      category: "Video Edits",
      duration: "8:15", 
      thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
      description: "Dynamic event highlight with multicamera coverage"
    },
    {
      id: 5,
      title: "Brand Identity Design",
      category: "Graphics",
      duration: "Brand Kit",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      description: "Complete visual identity for tech startup"
    },
    {
      id: 6,
      title: "Music Video",
      category: "Short Films",
      duration: "4:30",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
      description: "Creative music video with visual effects and color grading"
    }
  ],

  // Experience timeline
  experience: [
    {
      id: 1,
      company: "Sainma Hungama",
      role: "Video Editor & Content Creator",
      duration: "2023 - Present",
      description: ["Created engaging video content for digital platforms", "Managed end-to-end video production workflow"]
    },
    {
      id: 2,
      company: "PRU Telugu",
      role: "Freelance Video Editor",
      duration: "2022 - 2023",
      description: ["Edited promotional videos and social media content", "Collaborated with creative team on campaign development"]
    },
    {
      id: 3,
      company: "Day Dreamer Creations",
      role: "Founder & Creative Director",
      duration: "2022 - Present",
      description: ["Founded creative studio focusing on cinematic storytelling", "Led client projects from concept to final delivery"]
    }
  ],

  // Services offered
  services: [
    {
      id: 1,
      title: "Video Editing",
      description: "Professional video editing with cinematic touch",
      icon: "🎬"
    },
    {
      id: 2,
      title: "Photography", 
      description: "Creative photography for events and products",
      icon: "📸"
    },
    {
      id: 3,
      title: "Graphic Design",
      description: "Visual identity and brand design solutions",
      icon: "🎨"
    },
    {
      id: 4,
      title: "Social Content",
      description: "Reels and social media content creation",
      icon: "📲"
    }
  ],

  // Social media links
  social: {
    youtube: "https://youtube.com/@akhilosama",
    instagram: "https://instagram.com/akhilosama",
    whatsapp: "+91 9876543210"
  },

  // Navigation items
  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" }
  ]
};