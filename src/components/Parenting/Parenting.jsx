import "./Parenting.css"
import { Link } from "react-router-dom"
import { useState } from "react";
import { addToCart } from "../../cartUtils";
function Parenting(){
    const [showModal, setShowModal] = useState(false);
    return(
        <>
        <br /><br />
        
          <div className="links">
            <Link className="black" to="/">Home</Link>
            <Link className="normal" to="/forum">/Parenting Classes</Link>
        </div>
        {/* j2.webp o1.jpg o2.png o3.jpg */}
        <br />

        <h2 className="h-3">Online Classes</h2>

        <div className="online-classes">
          <div className="scroll-track">
              <div className="online-box">
                <img src="/images/j2.webp" alt="online-img" className="online-img" />
                <p><strong>Child Development</strong></p>
                <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                    
                </div>
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>
            </div>
            <div className="online-box">
                                <img src="/images/o1.jpg" alt="online-img" className="online-img" />
  <p><strong>Parenting techniques</strong></p>
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>

                </div>     
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>       </div>
            <div className="online-box">
                                <img src="/images/o2.png" alt="online-img" className="online-img" />
  <p><strong>Child Development</strong></p>  
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                </div>      
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>
                          </div>
            <div className="online-box">
                                <img src="/images/o3.jpg" alt="online-img" className="online-img" />
<p><strong>Discipline</strong></p>
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                </div>     
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>       </div>
                     <div className="online-box">
                <img src="/images/j2.webp" alt="online-img" className="online-img" />
                <p><strong>Child Development</strong></p>
                <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                    
                </div>
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>
            </div>
            <div className="online-box">
                                <img src="/images/o1.jpg" alt="online-img" className="online-img" />
  <p><strong>Parenting techniques</strong></p>
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>

                </div>     
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>       </div>
            <div className="online-box">
                                <img src="/images/o2.png" alt="online-img" className="online-img" />
  <p><strong>Child Development</strong></p>  
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                </div>      
                <button className="join"  onClick={() => setShowModal(true)}>
                        Join
                    </button>
                          </div>
            <div className="online-box">
                                <img src="/images/o3.jpg" alt="online-img" className="online-img" />
<p><strong>Discipline</strong></p>
 <div className="online-info">
                    <p>Starts on 28/08/2025    </p>
                    <p>10 Days</p>
                </div>     
                <button className="join"  onClick={() => setShowModal(true)}> 
                        Join
                    </button>       </div>
                    
          </div>
        </div>
          <br /><br />

          <h2 className="h-3">Workshops</h2>
          <div className="workshop-box">
            <div className="workshop">
                <img src="/images/w1.jpg" alt="work-img" className="work-img" />
                <p><strong>Child Care</strong></p>
                <p>Constructed by John Doe</p>
                <p>Senior Doctor</p>
                <p>Wed 28, Aug, 2025</p>
                <p>Time:10.00 am - 1.00 pm</p>
                <button className="register" onClick={() => setShowModal(true)}>
                    Register
                </button>
                {/* wi1.jpg w2.jpg w3.webp */}
            </div>
            <div className="workshop">
                                <img src="/images/w3.webp" alt="work-img" className="work-img" />
                <p><strong>First Step with Baby</strong></p>
                <p>Constructed by John Doe</p>
                <p>Senior Doctor</p>
                <p>Wed 28, Aug, 2025</p>
                <p>Time:10.00 am - 1.00 pm</p>
                   <button className="register" onClick={() => setShowModal(true)}>
                    Register
                </button>
            </div>
            <div className="workshop">
                                <img src="/images/w2.jpg" alt="work-img" className="work-img" />
                <p><strong>The Art of Baby Handling</strong></p>
                <p>Constructed by John Doe</p>
                <p>Senior Doctor</p>
                <p>Wed 28, Aug, 2025</p>
                <p>Time:10.00 am - 1.00 pm</p>
                   <button className="register" onClick={() => setShowModal(true)}>
                    Register
                </button>
            </div>
          </div>

          <div className="free-sign">
            <div className="free-con">
                <h2 className="h-2">Free Sign in to Join Classes and Workshops Now</h2>
            <button className="register" onClick={() => setShowModal(true)}>
                Register
            </button>
            </div>
                        <img src="/images/free.jpg" alt="free-img" className="free-img" />

          </div>
          <br /><br /><br />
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

export default Parenting;