function ProfileCard({ profile }) {
  return (
    <aside
      id="perfil"
      className="profile-card"
      aria-label="Perfil profesional rápido"
    >
      <div className="card-topline">
        <span className="card-kicker">PERFIL PROFESIONAL</span>
        <span className="sparkle" aria-hidden="true">
          ✳
        </span>
      </div>
      <p className="card-intro">{profile.cardIntro}</p>
      <dl className="profile-facts">
        <div>
          <dt>Enfoque</dt>
          <dd>Backend</dd>
        </div>
        <div>
          <dt>Ubicación</dt>
          <dd>{profile.city} · Remoto</dd>
        </div>

        <div>
          <dt>Disponibilidad</dt>
          <dd>
            <span className="status-dot" /> Abierto a oportunidades
          </dd>
        </div>
      </dl>
      <div className="card-footer">
        <span>HAGAMOS ALGO BUENO</span>
        <span aria-hidden="true">↗</span>
      </div>
    </aside>
  );
}

export default ProfileCard;
