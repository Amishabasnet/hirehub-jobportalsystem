
import { SlidersHorizontal } from "lucide-react";
import "./FilterSidebar.css";

function FilterSidebar({ filters, setFilters }) {
  const filterOptions = {
    jobType: ["Full Time", "Internship", "Part Time", "Remote"],
    location: [
      "Kathmandu",
      "Lalitpur",
      "Bhaktapur",
      "Pokhara",
      "Chitwan",
    ],
    category: [
      "Development",
      "Design",
      "Testing",
      "Marketing",
      "Data Science",
    ],
  };

  function handleCheckboxChange(group, value) {
    setFilters((prev) => {
      const selected = prev[group];

      const updated = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];

      return {
        ...prev,
        [group]: updated,
      };
    });
  }

  function clearFilters() {
    setFilters({
      jobType: [],
      location: [],
      category: [],
    });
  }

  function renderFilterGroup(title, group, options) {
    return (
      <div className="filter-group">
        <h4>{title}</h4>

        <div className="filter-options">
          {options.map((option) => (
            <label className="filter-option" key={option}>
              <input
                type="checkbox"
                checked={filters[group].includes(option)}
                onChange={() =>
                  handleCheckboxChange(group, option)
                }
              />

              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside className="filter-sidebar">

      <div className="filter-header">
        <h3>
          <SlidersHorizontal size={18} />
          Filters
        </h3>

        <button
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          Clear All
        </button>
      </div>

      {renderFilterGroup(
        "Job Type",
        "jobType",
        filterOptions.jobType
      )}

      {renderFilterGroup(
        "Location",
        "location",
        filterOptions.location
      )}

      {renderFilterGroup(
        "Category",
        "category",
        filterOptions.category
      )}

    </aside>
  );
}

export default FilterSidebar;
