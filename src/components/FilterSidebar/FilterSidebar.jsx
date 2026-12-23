import { SlidersHorizontal } from "lucide-react";
import "./FilterSidebar.css";

function FilterSidebar() {
    return(
        <aside className="filter-sidebar">

            <div className="filter-header">
                <h3>
                    <SlidersHorizontal size={20}/>
                    Filters
                </h3>

                <button className="clear-filter">Clear All</button>
            </div>

            {/* Job type  */}
            <div className="filter-group">
                <h4>Job Type</h4>

                <label>
                    <input type="checkbox"
                    value="Full Time" /> Full Time 
                    <span>(24)</span>
                </label>

                <label>
                    <input type="checkbox"
                    value="Internship" />
                    Internship
                    <span>(16)</span>
                </label>

                <label>
                    <input type="checkbox"
                    value="Part Time" />
                    Part Time
                    <span>(8)</span>
                </label>

                <label>
                    <input type="checkbox" value="Remote"/>
                    Remote <span>(6)</span>
                </label>
            </div>


            {/* location */}
            <div className="filter-group">
                <h4>Location</h4>

                <label>
                    <input type="checkbox" value="Kathmandu"/>Kathmandu 
                    <span>(18)</span>
                </label>

                <label>
                    <input type="checkbox" value="Lalitpur"/>Lalitpur 
                    <span>(12)</span>
                </label>

                <label>
                    <input type="checkbox" value="Bhaktapur"/>Bhaktapur 
                    <span>(7)</span>
                </label>

                <label>
                    <input type="checkbox" value="Pokhara"/>Pokhara 
                    <span>(5)</span>
                </label>

                <label>
                    <input type="checkbox" value="Butwal"/>Butwal 
                    <span>(6)</span>
                </label>
            </div>


            {/* category */}
            <div className="filter-group">
                <h4>Category</h4>

                <label>
                    <input type="checkbox" value="Development" />
                    Development <span>(20)</span>
                </label>

                <label>
                    <input type="checkbox" value="Design" />
                    Design <span>(8)</span>
                </label>

                <label>
                    <input type="checkbox" value="Testing" />
                    Testing <span>(6)</span>
                </label>

                <label>
                    <input type="checkbox" value="Marketing" />
                    Marketing <span>(5)</span>
                </label>

                <label>
                    <input type="checkbox" value="Data Science" />
                    Development <span>(4)</span>
                </label>
            </div>

            <button className="apply-filter-btn">
                Apply Filters
            </button>
        </aside>
    )
}
export default FilterSidebar;