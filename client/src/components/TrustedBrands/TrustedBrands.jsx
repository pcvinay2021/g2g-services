import "./TrustedBrands.css";

/*
  Brand logos (optional):
  Put a logo file in  src/assets/brands/  named after the brand in lowercase
  with no spaces, for example:  bose.png   cpplus.svg   grandstream.webp
  If a logo exists it is shown automatically; otherwise the brand name is shown.
*/

/*
  SHOW_LOGOS = true  -> shows the logo where a file exists
  SHOW_LOGOS = false -> shows clean brand names for every brand
  Keep it false until every logo file is a full, uncropped logo,
  so that all the boxes look the same.
*/
const SHOW_LOGOS = false;

// brand name -> alternate file name (only if the file is named differently)
const fileAlias = { grandstream: "grandstrem" };

const logoFiles = import.meta.glob(
  "../../assets/brands/*.{png,svg,webp,jpg,jpeg,jfif,gif,avif}",
  { eager: true, import: "default" }
);

const logoFor = (name) => {
  if (!SHOW_LOGOS) return null;
  const base = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const slug = fileAlias[base] || base;
  const key = Object.keys(logoFiles).find((path) => {
    const file = path.split("/").pop().replace(/\.[^.]+$/, "");
    return file.toLowerCase() === slug;
  });
  return key ? logoFiles[key] : null;
};

function TrustedBrands() {
  const brands = [
    "BOSE",
    "CISCO",
    "CP PLUS",
    "DELL",
    "DORMA",
    "FAAC",
    "GRANDSTREAM",
    "HOPE",
    "HP",
    "MATRIX",
    "PEOPLELINK",
    "REALTIME",
    "SMARTNODE",
    "SYNTEL",
    "TIMEWATCH",
  ];

  return (
    <section className="g2g-trusted-brands">

      <div className="g2g-brands-container">

        <div className="g2g-brands-heading">

          <span className="g2g-section-label">
            TRUSTED TECHNOLOGY PARTNERS
          </span>

          <h2>
            Technology from brands
            <br />
            <span>you can trust.</span>
          </h2>

          <p>
            We work with globally recognized technology
            brands to deliver reliable products and
            professional infrastructure solutions.
          </p>

        </div>


        <div className="g2g-brands-list">

          {brands.map((brand) => {
            const logo = logoFor(brand);

            return (
              <div
                className="g2g-brand-item"
                key={brand}
                title={brand}
                data-initial={brand.charAt(0)}
              >
                {logo ? (
                  <img src={logo} alt={brand} loading="lazy" />
                ) : (
                  brand
                )}
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default TrustedBrands;
