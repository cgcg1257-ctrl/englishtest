import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Link to="/" className="logo logo--light">
            <span className="logo__mark">말</span>
            <span className="logo__text">말문 영어</span>
          </Link>
          <p className="footer__tag">Speak first, study later.</p>
        </div>
        <div className="footer__links">
          <Link to="/curriculum">커리큘럼</Link>
          <Link to="/teachers">강사진</Link>
          <Link to="/pricing">수강료</Link>
          <Link to="/pricing#faq">FAQ</Link>
          <Link to="/apply">무료 체험 신청</Link>
        </div>
        <p className="footer__copy">© <span id="year">{new Date().getFullYear()}</span> 말문 영어. All rights reserved.</p>
      </div>
    </footer>
  );
}
