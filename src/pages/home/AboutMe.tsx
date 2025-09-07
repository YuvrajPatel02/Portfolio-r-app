import ProfessionalImg from "../..//assets/prof.jpg";
import BackPhoto from "../..//assets/back-image.jpg";

export const AboutMe = () => {
  return (
    <section className="flex gap-10 justify-between items-center min-h-screen w-full px-8">
      <div className="w-1/2 flex h-1/2 justify-center">
        <div
          className="w-[550px] h-[650px] drop-shadow-[0_0_8px_white] flex items-center justify-center rounded-2xl bg-no-repeat bg-cover bg-center"
          style={{ backgroundImage: `url(${BackPhoto})` }}
        >
          <img
            src={ProfessionalImg}
            alt="Profile"
            className="w-[350px] h-auto object-cover rounded-2xl shadow-lg mt-35"
          />
        </div>
      </div>

      <div className="w-1/2 h-1/2 flex flex-col justify-between gap-8 p-14">
        <h1 className="text-8xl font-bold text-gray-900 ">About Me</h1>
        <div>
          <p className="text-lg text-gray-700 leading-relaxed">
            I&apos;m <span className="font-semibold">Yuvraj Patel</span>, a{" "}
            <span className="font-semibold">
              22 years old Graphic Designer and Freelancer
            </span>
            . I&apos;m currently a student who enjoys doing illustration and
            designs.
          </p>
        </div>
        <div>
          <p className="text-lg text-gray-700 leading-relaxed">
            My passion is to transfer my colorful thoughts through my work.
            I&apos;m easy-going, great at leadership, and excellent at time
            management. I love working with people, especially if they share the
            same passion I have for what they do.
          </p>
        </div>
        <div className="flex justify-between items-center container mt-10">
          <p className="text-sm text-gray-500">Work Showcase 2024</p>
          <p className="text-sm text-gray-500">2024</p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
