import { useEffect, useState } from "react";

const statsData = [
  { num: 4, text: "Years of experience" },
  { num: 26, text: "Projects completed" },
  { num: 12, text: "Themes & Extensions" },
  { num: 500, text: "Code commits" },
];

const Counter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // ثانيتين
    const increment = Math.ceil(target / (duration / 30));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

const Stats = () => {
  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
          {statsData.map((item, index) => (
            <div
              key={index}
              className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
            >
              <div className="text-4xl xl:text-6xl font-extrabold font-outfit text-white">
                <Counter target={item.num} />
                {item.num === 500 && "+"}
              </div>
              <p
                className={`${
                  item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
                } leading-snug text-white/80 font-inter`}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
