import "./Blog.css"
import { Link } from "react-router-dom";
function Blog(){
    return(
        <>
        <br />
          <div className="links">
            <Link className="black" to="/">Home</Link>
            <Link className="normal" to="/forum">/Blogs</Link>
        </div>
        
        <h2 className="h-2">Blogs</h2>
        
        <h4 className="h-4">The Story of My Rainbow Boy</h4>
        <img src="/images/b1.jpg" alt="blog-img" className="blog-img" />
        <p>When I say my daughter is my “Rainbow Baby,” it comes from a place of deep emotion. After experiencing the heartbreak of a miscarriage, I never thought I would feel hope again. But when she was born, it was like a rainbow appearing after a storm — a beautiful, miraculous sign that life can surprise us with joy even after sorrow.

Every moment with her feels precious. I find myself watching her sleep, counting each tiny breath, and cherishing her laughter more than I ever thought possible. The first time she smiled, I felt a mix of overwhelming happiness and quiet gratitude for the journey that led her to us. There’s still a part of me that carries the memory of the loss, and sometimes, it makes me pause and reflect on how fragile and beautiful life truly is.

Being a parent to a Rainbow Baby has taught me patience, hope, and the power of resilience. She is a reminder that even after pain, love can grow stronger, and happiness can find its way back into our hearts. Every hug, every giggle, every milestone feels like a celebration of life — a testament to the rainbow that follows the storm.</p>
        
<br />
        <h4 className="h-4">Baby Dry Skin: Symptoms,
Causes and Treatment</h4>
<img src="/images/b2.jpg"alt="blog-img" className="blog-img"/>
<p>
As a parent, nothing is more important than my baby’s health and happiness. I pay close attention to every detail, from the food they eat to the products I choose for their care. Ensuring proper nutrition is just the beginning — it’s about creating a safe and comfortable environment that supports their growth and development. Every little decision, whether it’s selecting gentle skincare, choosing the right clothing, or monitoring daily routines, matters because their well-being comes first. Watching my baby thrive gives me peace of mind and joy, knowing that I am doing everything possible to keep them healthy, happy, and comfortable every single day.
</p>
 <br />

<h4 className="h-4">Raisins for babies- Health
benefits and risks</h4>
<img src="/images/b4.jpg" alt="blog-img" className="blog-img"/>
<p>
Many parents love giving raisins to their little ones because they are tiny, naturally sweet, and packed with energy. These small, wrinkled fruits have been enjoyed for centuries and are celebrated for their nutritional benefits, including essential minerals, vitamins, and healthy carbohydrates. Raisins are convenient snacks that can support growth and provide a quick boost of energy for active babies and toddlers. However, it’s important to serve them safely — either chopped or softened — to avoid any risk of choking. When included thoughtfully in a balanced diet, raisins can be a healthy and tasty treat, helping children develop a love for natural foods while supplying important nutrients that support overall health and development.
</p>
<br />
<h4 className="h-4">Hernia in Babies - Types, Causes,
Signs and Treatment</h4>
<img src="/images/b6.jpg"alt="blog-img" className="blog-img"/>
<p>
A hernia is a noticeable lump that can appear under the skin, often in the tummy or groin area, and can vary in size. For parents, it can be worrying to see, but understanding the cause helps ease concerns. Hernias occur when the muscles around the abdomen or pelvic region are weak or develop a small gap, allowing internal organs or tissues to push through. While some hernias are small and painless, others may require medical attention, especially if they cause discomfort or grow over time. Recognizing the signs early and consulting a pediatrician ensures that your child receives the proper care. With the right guidance and treatment, most hernias can be managed safely, giving parents peace of mind and keeping their little ones healthy and comfortable.
</p>
      <br />  </>
    )
}

export default Blog;