import "./Forum.css"
import { Link } from "react-router-dom";
import { useState } from "react";

function Forum(){
      const [showModal, setShowModal] = useState(false);
    return(
        <>
        <br /><br />
          <div className="links">
            <Link className="black" to="/">Home</Link>
            <Link className="normal" to="/forum">/Forum</Link>
        </div>
        <br />

        <button className="forum">
            Join Forum
        </button>
        <br />

        <div className="forums">
            <div className="forum-card">
                <img src="/images/j1.jpg" alt="forum-img" className="forum-img"/>
                <div className="forum-con">
                    <p><strong>Pregnancy</strong></p>
                    <p>Join forum to ask or share something</p>
                    <button className="join-forum" onClick={() => setShowModal(true)}>
                        Join
                    </button>
                </div>
            </div>
            <div className="forum-card">
                                <img src="/images/j2.webp" alt="forum-img" className="forum-img"/>
  <div className="forum-con">
                    <p><strong>Parenting</strong></p>
                    <p>Join forum to ask or share something</p>
                    <button className="join-forum" onClick={() => setShowModal(true)}>
                        Join
                    </button>
                </div>
            </div>
            <div className="forum-card">
                                <img src="/images/j3.jpg" alt="forum-img" className="forum-img"/>
  <div className="forum-con">
                    <p><strong>Chilcare</strong></p>
                    <p>Join forum to ask or share something</p>
                    <button className="join-forum" onClick={() => setShowModal(true)}>
                        Join
                    </button>
                </div>
            </div>
            <div className="forum-card">
                                <img src="/images/j4.jpg" alt="forum-img" className="forum-img"/>
  <div className="forum-con">
                    <p><strong>Product Reviews</strong></p>
                    <p>Join forum to ask or share something</p>
                    <button className="join-forum" onClick={() => setShowModal(true)}>
                        Join
                    </button>
                </div>
            </div>
        </div>
        <br /><br />
           <Link className="blogs" to="/blogs">
                Blogs
            </Link>
            <br />

        <div className="blog-container">
         
<div className="blog-box">
    <img src="/images/b1.jpg" alt="blog-img" className="blog-img" />
    <div className="blog-content">
        <h4>The Story of My Rainbow Boy</h4>
        <p>What does it mean when I say that my
daughter is my 'Rainbow Baby'? A
'Rainbow Baby' is a baby that is born
following a miscarriage or an infant
loss. Just like a beautiful and....</p>
<Link className="read-more" to="/blogs">Read More</Link>
    </div>
</div>
<div className="blog-box">
      <img src="/images/b2.jpg" alt="blog-img" className="blog-img" />
      <div className="blog-content">
        <h4>Baby Dry Skin: Symptoms,
Causes and Treatment</h4>
<p>For a parent, their baby's health is of
utmost importance. This means taking
care of their internal health by ensuring
the right kind of nutrition and choosing
products that not only secure their
well-being but also their comfort...</p>
<Link className="read-more" to="/blogs">Read More</Link>
      </div>
</div>
<div className="blog-box">
      <img src="/images/b4.jpg" alt="blog-img" className="blog-img" />
      <div className="blog-content">
<h4>Raisins for babies- Health
benefits and risks</h4>
<p>Many of us love a good old raisin- they
are small, wrinkled packets of energy
that have been around since medieva
times and are famous for being a
natural source of minerals, vitamins,
and carbohydrates...</p>
<Link className="read-more" to="/blogs">Read More</Link>
      </div>
</div>
<div className="blog-box">
      <img src="/images/b6.jpg" alt="blog-img" className="blog-img" />
      <div className="blog-content">
<h4>Hernia in Babies - Types, Causes,
Signs and Treatment</h4>
<p>A hernia is a lump that develops under
the skin, in the tummy or groin region,
and in variable sizes. When the muscles
across the tummy area and the pelvic
region weaken or develop a gap, it can
lead to the protrusion of organs...</p> 
<Link className="read-more" to="/blogs">Read More</Link>
      </div>
</div>

        </div>
        <br /><br />

             {showModal && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h2>Sign in to register</h2>

      <label>Name</label>
      <input type="text" placeholder="John Doe" />

      <label>Email</label>
      <input type="email" placeholder="johndoe@gmail.com" />

      <label>Password</label>
      <div className="password-box">
        <input type="password" placeholder="XXXXXX" />
      </div>

      <p className="forgot">Forget password?</p>

      <div className="modal-buttons">
        <button className="back" onClick={() => setShowModal(false)}>
          Back
        </button>
        <button className="submit">
          Register
        </button>
      </div>

    </div>
  </div>
)}
      
        </>
    )
}

export default Forum;