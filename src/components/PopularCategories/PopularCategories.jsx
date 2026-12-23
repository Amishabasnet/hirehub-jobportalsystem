import { BarChart, Code, Headphones, Megaphone, Palette, ShieldCheck } from "lucide-react";
import "./PopularCategories.css";

const categories = [
  {
    id: 1,
    name: "Development",
    jobs: "120 Jobs",
    icon: Code,
  },
  {
    id: 2,
    name: "UI/UX Design",
    jobs: "45 Jobs",
    icon: Palette,
  },
  {
    id: 3,
    name: "Quality Assurance",
    jobs: "35 Jobs",
    icon: ShieldCheck,
  },
  {
    id: 4,
    name: "Data & Analytics",
    jobs: "28 Jobs",
    icon: BarChart,
  },
  {
    id: 5,
    name: "Customer Support",
    jobs: "50 Jobs",
    icon: Headphones,
  },
  {
    id: 6,
    name: "Marketing",
    jobs: "65 Jobs",
    icon: Megaphone,
  },
];

function PopularCategories(){
    
    return(
        <section className="popular-categories">
            <div className="container">

                <div className="categories-header">
                    <span className="section-subtitle">
                        EXPLORE CAREER PATHS
                    </span>

                    <h2>Popular Categories</h2>

                    <p>Explore opportunities across different industries.</p>
                </div>

                <div className="categories-grid">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <div className="category-card" key={category.id}>
                                <div className="category-icon">
                                    <Icon size={25} />
                                </div>

                                <h3>{category.name}</h3>
                                <p>{category.jobs}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}
export default PopularCategories;