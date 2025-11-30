export default function Feature({ blok }) {
  return (
    <div className="teaser_wrapper d-flex justify-content-center p-3">
      <div className="feature d-flex align-items-center p-4 rounded shadow-sm">
        <span className="feature-text">{blok.headline}
        </span>
      </div>
    </div>
  );
}
