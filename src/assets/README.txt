Place your profile photo here as "profile.jpg" (or .png) if you want to
swap the initials avatar in the Hero section for a real photo.

Then in src/sections/Hero.jsx, replace the initials <span> inside the
circular frame with:

  import profileImg from "../assets/profile.jpg";
  ...
  <img src={profileImg} alt="Yogasri K" className="w-full h-full object-cover" />
