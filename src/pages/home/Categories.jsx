import { categories } from "../../constants/categories.js";
import { asset } from "../../utils/asset.js";

export default function Categories() {
  return (
    <section className="categories" aria-labelledby="categories-title">
      <div className="categories-container">
        <h2 className="categories-title" id="categories-title">Categories</h2>

        <div className="categories-list">
          {categories.map((category) => (
            <a href="#collections" className="category-item" id={category.id} key={category.id}>
              <div className="category-image">
                <img src={asset(category.image)} alt={category.label} width="232" height="225" loading="lazy" decoding="async" />
              </div>
              <span>{category.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
