import { products } from "@/lib/products";

// Plain HTML form → /api/quote.php on Hostinger. Works with zero JavaScript.
export default function QuoteForm({ product, compact = false }: { product?: string; compact?: boolean }) {
  return (
    <form className={`qf ${compact ? "qf-compact" : ""}`} action="/api/quote.php" method="post" encType="multipart/form-data">
      {!compact && (
        <p id="form-error" className="form-error" role="alert">
          Please fill in your name, a valid email, box type and quantity, then try again.
        </p>
      )}
      <input type="hidden" name="source_page" value={product ?? "quote-page"} />
      {/* honeypot: real people never see or fill this */}
      <div className="hp" aria-hidden>
        <label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="qf-row">
        <label>
          Full name*
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email*
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="qf-row">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          Box type*
          <select name="box_type" required defaultValue={product ?? ""}>
            <option value="" disabled>Select a box</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
            <option value="other">Other / not sure</option>
          </select>
        </label>
      </div>
      <fieldset className="qf-dims">
        <legend>Size (inches)</legend>
        <input name="length" inputMode="decimal" placeholder="Length" aria-label="Length in inches" />
        <input name="width" inputMode="decimal" placeholder="Width" aria-label="Width in inches" />
        <input name="height" inputMode="decimal" placeholder="Height" aria-label="Height in inches" />
      </fieldset>
      <div className="qf-row">
        <label>
          Quantity*
          <select name="quantity" required defaultValue="">
            <option value="" disabled>Select quantity</option>
            {["100", "250", "500", "1,000", "2,500", "5,000", "10,000+"].map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </label>
        {!compact && (
          <label>
            Company
            <input name="company" autoComplete="organization" />
          </label>
        )}
      </div>
      {!compact && (
        <label>
          Project details
          <textarea name="message" rows={4} placeholder="Material, printing, finishing, deadline — anything that helps us price it." />
        </label>
      )}
      <label className="qf-file">
        <strong>Upload your logo or artwork</strong>
        <small>Optional · AI, PDF, PNG, JPG or SVG · up to 10 MB</small>
        <input type="file" name="artwork" accept=".ai,.pdf,.png,.jpg,.jpeg,.svg,.eps" />
      </label>
      <button type="submit" className="btn btn-primary btn-block">Get My Free Quote <span className="arr">→</span></button>
      <p className="qf-note">No obligation. We never share your details.</p>
    </form>
  );
}
