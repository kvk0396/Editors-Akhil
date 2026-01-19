// Mock data for Akhil Osama's Portfolio Website
//import profileImg from './assets/profile.jpg';
import finalcutproLogo from './assets/finalcutprologo.png';
export const mockData = {
  // Personal Information
  personal: {
    name: "Akhil Osama",
    tagline: "Crafting Visuals That Speak Louder Than Words",
    subtitle: "Filmmaker • Video Editor • Creative Director",
    description: "I'm Akhil Osama, a passionate visual content creator based in Hyderabad. I specialize in storytelling through video editing, motion graphics, and photography. Completed B.Tech in IT from CMR Engineering College, I founded Day Dreamer Creations to explore cinematic expression.",
    education: "Graduated in B.Tech in IT from CMR Engineering College",
    location: "Hyderabad",
    email: "akhilosma@gmail.com",
    image: "https://res.cloudinary.com/di0zvszij/image/upload/v1768846802/Photo9_wmyzgz.jpg",
    aboutmeImg : "https://res.cloudinary.com/di0zvszij/image/upload/v1768834631/Photo10_1_ddoqtz.jpg"
    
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
      id: 7,
      title: "Adobe Illustrator",
      subtitle: "Vector Graphics",
      category: "design",
      proficiency: 82,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
      color: "#FF9A00"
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
    }
  ],

  // Portfolio projects
  portfolio: [
    {
      id: 1,
      title: "Mobsters - From Downtown",
      category: "Short Films",
      duration: "31:04",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768830695/THUMBNAIL_smmawy.jpg",
      video : "https://www.youtube.com/watch?v=lExbxXSctog",
      description: "A gritty tale of power, loyalty, and betrayal.A Crime Thriller Drama"
    },
    {
      id: 2,
      title: "Cooking edit",
      category: "Video Edits", 
      duration: "00:27",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768827116/Stiching_thumbnail_hjlt1z.jpg",
      video : "https://res.cloudinary.com/di0zvszij/video/upload/v1768822411/stitching_task_a3vcaq.mp4",
      description: "The video features rich cinematic color grading, utilizing deep shadows and vibrant warm tones to highlight the textures of the marinade and the sear."
    },
    {
      id: 3,
      title: "Vikram movie poster edit",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768832355/Photo4_q9qzhg.jpg",
      description: "A triptych Vikram movie poster edit, combining three different, high-contrast portraits of the subject. The central image is flanked by two profiles, all with a gritty, textured look. "
    },
    {
      id: 4,
      title: "Cafe Edit",
      category: "Video Edits",
      duration: "00:52", 
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768827424/FatherCafeThumbnail_cuyscy.jpg",
      video : "https://res.cloudinary.com/di0zvszij/video/upload/v1768826865/FathersCafe_iltsot.mp4",
      description: "A dynamic cafe promo video edit"
    },
    {
      id: 5,
      title: "Voice Over on The Alchemist",
      category: "Motion Graphics",
      duration: "00:30",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768826580/voice_over_q3uviy.png",
      video: "https://res.cloudinary.com/di0zvszij/video/upload/v1768825636/VOICE_OVER_assignment-_iu45e6.mp4",
      description: "A motion graphics demo for a Voice over on the book The Alchemist"
    },
    
    {
      id: 6,
      title: "The Deal",
      category: "Short Films",
      duration: "9:09",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768831323/DealThumbnail_ggocpb.jpg",
      video: "https://www.youtube.com/watch?v=sUQ6dGau70I",
      description: "My first shortfilm about a thrilling deal gone wrong. A Crime Thriller Drama."
    },

    {
      id: 7,
      title: "Over treated Generation ",
      category: "Motion Graphics",
      duration: "00:41",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768825376/360_F_286557421_qGGhhdxQz72JUTPyFsRHdmsXTlS8bcMH_hyiwjp.jpg",
      video: "https://res.cloudinary.com/di0zvszij/video/upload/v1768822875/over_treated_generation_-_animation_required_srwski.mp4",
      description: "A health realted motion graphics video emphasizing awareness"
    },

    {
      id: 8,
      title: "Bike ride",
      category: "Video Edits",
      duration: "00:32",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768827996/GTThumbnail_clxm4r.jpg",
      video: "https://res.cloudinary.com/di0zvszij/video/upload/v1768822361/0625_pgsphv.mp4",
      description: "A cinematic video edit of a bike rider"
    },
    {
      id: 8,
      title: "Temporal Warfare",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768831855/Photo3_fvgyt2.jpg",
      description: "A dramatic composite edit featuring the subject with an AK-47 against a complex, layered background of a clock and falling bullets. The warm, high-contrast lighting and overlay text create an action-movie poster aesthetic."
    },
    {
      id: 9,
      title: "Into the Shadows",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768832345/Photo8_rqujyc.jpg",
      description: "A high-contrast, black and white portrait. The subject is side-lit, creating deep shadows and emphasizing the texture of his hair, beard, and denim shirt. The mood is contemplative and dramatic."
    },
    {
      id: 10,
      title: "High-Key Reflection",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768832336/Photo5_btf96o.jpg",
      description: "A high-key, black and white portrait with a completely white background. The subject, wearing glasses, is lit from the front, creating a clean, graphic look with sharp contrast."
    },
    { 
      id: 11,
      title: "The Cowboy edit",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768832336/Photo7_jbmfep.jpg",
      description: "A studio portrait of a subject in a cowboy hat, tipping it. The lighting is a vibrant purple and red split, creating a colorful and atmospheric look, with the light defining the subject's form against a dark background."
    },
    { 
      id: 12,
      title: "The Survivor",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768831853/Photo1_hinwzo.jpg",
      description: "A composite image placing the subject in a post-apocalyptic zombie scene. The subject, holding a rifle, stands over a zombie, with others in a field under a stormy, moody sky. The lighting is dark and atmospheric, blending the subject into the edited environment."
    },
    { 
      id: 13,
      title: "Neon Noir",
      category: "Photo Edits",
      // duration: "Portfolio",
      thumbnail: "https://res.cloudinary.com/di0zvszij/image/upload/v1768833553/Photo11_1_ylsq3p.jpg",
      description: "A moody, close-up portrait with blue and yellow split lighting. The subject looks down, with the lighting creating deep shadows and highlighting the side of his face, emphasizing texture and mood."
    },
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
    youtube: "https://www.youtube.com/@akhilosama2561",
    instagram: "https://www.instagram.com/akhil.osama/",
    phone: "+91 9398109496"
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
