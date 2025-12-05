import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Machine Learning & Deep Learning
  { name: "Machine Learning", level: 80, category: "Machine Learning & Deep Learning" },
  { name: "Deep Learning", level: 60, category: "Machine Learning & Deep Learning" },
  { name: "NLP(Basics)", level: 80, category: "Machine Learning & Deep Learning" },
  { name: "Computer Vision(Basics)", level: 80, category: "Machine Learning & Deep Learning" },
  { name: "Model Evaluation & Tuning", level: 80, category: "Machine Learning & Deep Learning" },

  // Data Processing & Analysis
  { name: "Data Analysis", level: 85, category: "Data Processing & Analysis" },
  { name: "NumPy", level: 80, category: "Data Processing & Analysis" },
  { name: "Pandas", level: 80, category: "Data Processing & Analysis" },
  { name: "SQL", level: 75, category: "Data Processing & Analysis" },
  { name: "Data Preprocessing", level: 75, category: "Data Processing & Analysis" },

  // Tools & Libraries
  { name: "TensorFlow / Keras", level: 60, category: "Tools & Libraries" },
  { name: "Matplotlib / Seaborn", level: 80, category: "Tools & Libraries" },
  { name: "Scikit-Learn", level: 90, category: "Tools & Libraries" },
  { name: "Jupyter Notebook", level: 70, category: "Tools & Libraries" },
  { name: "Streamlit", level: 70, category: "Tools & Libraries" },
  { name: "Git/GitHub", level: 75, category: "Tools & Libraries" },

  // Programming
  { name: "Python", level: 90, category: "Programming" },

  
];

const categories = ["all", "Machine Learning & Deep Learning", "Data Processing & Analysis", "Tools & Libraries", "Programming"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary/50"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
