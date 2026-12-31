import { FiDownload } from "react-icons/fi";
import TypewriterRole from "../components/TypewriterRole";
import Social from "../components/Social";
import Photo from "../components/Photo";
import Stats from "../components/Stats";

const Home = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* النصوص والأزرار (اليسار) */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            {/* التخصصات بحركة التيرمنال */}
            <TypewriterRole />

            <h1 className="text-[48px] xl:text-[80px] leading-[1.1] font-semibold font-outfit mb-6 mt-2">
              Hello I'm <br />
              <span className="text-accent">Ahmed</span>
            </h1>

            <p className="max-w-[500px] mb-9 text-white/80 font-inter">
              I excel at crafting elegant digital experiences, custom themes,
              and VS Code extensions, with strong proficiency in React and
              modern frontend technologies.
            </p>

            {/* زر تحميل CV + أيقونات السوشيال */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a
                href="/assets/cv.pdf"
                download
                className="uppercase flex items-center gap-2 rounded-full border border-accent bg-transparent px-7 py-3 font-semibold text-accent transition-all duration-200 ease-out hover:bg-accent hover:text-primary hover:-translate-y-1.5 hover:shadow-[0_6px_0_0_#008f55] active:translate-y-0 active:shadow-none cursor-pointer"
              >
                <span>Download CV</span>
                <FiDownload className="text-xl" />
              </a>

              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-10 h-10 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* الصورة الشخصية والدائرة المتحركة (اليمين) */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>

      {/* شريط الإحصائيات */}
      <Stats />
    </section>
  );
};

export default Home;
