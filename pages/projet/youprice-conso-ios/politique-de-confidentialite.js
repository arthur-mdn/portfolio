import Head from "next/head";
import Link from "next/link";

export default function YouPriceConsoPrivacyPolicy() {
  const title = "Politique de confidentialité — Conso mobile pour YouPrice";
  const description =
    "Connexion à YouPrice, relevés de consommation, affichage dans les widgets et suppression des données sur votre appareil.";
  const projectPath = "/projet/youprice-conso-ios";
  const canonical = `https://mondon.pro${projectPath}/politique-de-confidentialite`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
      </Head>

      <main className="page-shell">
        <div className="container" style={{ maxWidth: "46rem" }}>
          <p className="section-label">Conso mobile pour YouPrice</p>
          <h1
            className="section-title"
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
              marginBottom: "1rem",
            }}
          >
            Politique de confidentialité
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
            Dernière mise à jour le <time dateTime="2026-12-30">30 décembre 2026</time>
          </p>

          <div className="content-block" style={{ marginTop: 0 }}>
            <h2>1. L’application et ses widgets</h2>
            <p>
              Conso mobile pour YouPrice, affichée sous le nom « YouPrice Conso »
              sur votre appareil, est une application indépendante éditée par
              Arthur Mondon, sans affiliation avec l’opérateur YouPrice.
            </p>
            <p>
              Vous pouvez découvrir les widgets avec des données fictives sans
              vous connecter. Pour afficher vos propres consommations, vous avez
              besoin d’un compte YouPrice et d’une ligne active. Aucun compte
              supplémentaire n’est créé.
            </p>
            <p>
              Les relevés circulent directement entre votre appareil et YouPrice.
              Ils ne transitent par aucun serveur de l’éditeur. L’application
              et les widgets n’intègrent ni publicité ni outil de mesure d’audience.
            </p>

            <h2>2. Connexion à votre espace client</h2>
            <p>
              Vous saisissez vos identifiants sur le site de YouPrice, dans une
              fenêtre intégrée à l’application. L’opérateur reçoit les informations
              du formulaire. L’application ne lit ni votre mot de passe ni le code
              de confirmation que vous saisissez.
            </p>
            <p>
              Le site peut enregistrer des cookies et un identifiant permettant
              de reconnaître votre appareil lors d’une prochaine connexion.
              Ces données restent dans un espace web réservé à l’application,
              distinct de Safari et inaccessible aux widgets. Vous pouvez les
              effacer en <a href="#effacement">réinitialisant l’application</a>.
            </p>

            <h2>3. Consultation des consommations</h2>
            <p>
              À la connexion, YouPrice fournit un jeton de session. Il permet
              à l’application et aux widgets de consulter vos lignes actives et
              de demander les derniers relevés, y compris en arrière-plan.
              Le numéro complet de la ligne choisie est transmis à YouPrice pour
              cette consultation. Les échanges sont chiffrés en HTTPS.
            </p>
            <p>
              Le relevé comprend le volume Internet, le nombre de SMS, la durée
              cumulée des appels et les plafonds disponibles par zone. Lorsqu’un
              plafond manque, l’application peut consulter vos commandes et la
              fiche du forfait actif chez YouPrice. Elle ne conserve pas ces
              documents.
            </p>
            <p>
              Le choix de la zone ne nécessite aucune géolocalisation.
              L’application n’accède ni au contenu de vos messages, ni à vos
              contacts, ni au journal d’appels du téléphone.
            </p>
            <p>
              YouPrice gère votre compte et les relevés liés à votre contrat.
              Sa{" "}
              <a
                href="https://www.youprice.fr/charte-ethique-protection-donnees/"
                target="_blank"
                rel="noopener noreferrer"
              >
                charte de protection des données
              </a>{" "}
              précise les finalités de ces traitements, les destinataires,
              les règles de conservation et les éventuels transferts hors de
              l’Union européenne.
            </p>

            <h2>4. Conservation sur l’appareil</h2>
            <p>
              Le jeton, les numéros de ligne, les derniers relevés datés et
              les préférences des lignes sont enregistrés dans le stockage
              sécurisé de l’appareil. Cet enregistrement est partagé avec
              les widgets et n’est pas synchronisé avec iCloud.
            </p>
            <p>
              L’application retire le jeton lorsqu’elle détecte son expiration.
              Les derniers relevés peuvent donc rester visibles après la fin
              de la session. Ils sont conservés jusqu’à leur remplacement ou
              leur effacement. Vous pouvez supprimer les lignes enregistrées et
              les préférences en réinitialisant l’application.
            </p>

            <h2>5. Informations visibles à l’écran</h2>
            <p>
              Le sélecteur de ligne peut afficher votre numéro complet dans
              l’application. Sur l’écran d’accueil, le widget affiche un libellé
              ou un numéro partiellement masqué. Sur l’écran verrouillé, il
              n’affiche aucun numéro. Vos compteurs restent visibles pour les
              personnes ayant accès à ces écrans, selon vos réglages.
            </p>
            <p>
              Le système conserve les réglages de chaque widget, notamment
              la ligne choisie et le plafond Internet que vous pouvez renseigner
              manuellement.
            </p>

            <h2 id="effacement">6. Effacer vos données</h2>
            <p>
              Dans l’application, touchez le bouton d’information, puis{" "}
              <strong>À propos</strong> et <strong>Réinitialiser</strong>.
              Confirmez pour arrêter les consultations et effacer la session,
              les lignes, les relevés, les préférences et les données web du
              portail sur cet appareil.
            </p>
            <p>
              Retirez également les widgets pour supprimer leurs réglages. Un
              ancien relevé peut rester visible le temps qu’iOS actualise l’écran.
              La réinitialisation ne supprime ni votre compte YouPrice, ni votre
              forfait, ni les mots de passe enregistrés dans votre gestionnaire.
            </p>

            <h2 id="assistance">7. Assistance et contact</h2>
            <p>
              Si votre widget affiche un ancien relevé, vérifiez la ligne et
              la zone sélectionnées, puis touchez <strong>Actualiser</strong>
              {" "}dans l’application. Reconnectez-vous si la session a expiré.
              iOS choisit le moment où le widget se met à jour. Pour une
              question de facturation, contactez directement{" "}
              <a
                href="https://www.youprice.fr/contact/"
                target="_blank"
                rel="noopener noreferrer"
              >
                le service client YouPrice
              </a>.
            </p>
            <p>
              Pour toute question sur l’application, ses widgets ou vos données,
              écrivez à Arthur Mondon à{" "}
              <a href="mailto:contact@mondon.pro">contact@mondon.pro</a>.
              Indiquez si besoin votre version d’iOS et le format du widget.
              Ne communiquez jamais de mot de passe, de code de confirmation,
              de jeton, de numéro complet ou de capture de votre espace client.
            </p>
            <p>
              En cas de demande d’assistance, l’éditeur utilise votre adresse
              et le contenu du message pour vous répondre. Ces échanges passent
              par les services de messagerie et sont conservés le temps de
              traiter votre demande. Si vous utilisez le formulaire du portfolio,
              consultez également la{" "}
              <Link href="/rgpd">politique de confidentialité du site</Link>.
            </p>

            <h2 id="vos-droits">8. Vos droits</h2>
            <p>
              Vous pouvez contacter l’éditeur pour demander l’accès à vos données,
              leur rectification, leur effacement ou la limitation de leur
              traitement. Selon les conditions applicables, vous pouvez également
              vous opposer au traitement, demander la portabilité de vos données
              ou retirer votre consentement.
            </p>
            <p>
              Pour les données détenues par l’opérateur, vous pouvez contacter
              son délégué à la protection des données à{" "}
              <a href="mailto:dpo@youprice.fr">dpo@youprice.fr</a>. Vous pouvez
              aussi adresser une réclamation à la{" "}
              <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">
                CNIL
              </a>.
            </p>

            <Link href={projectPath} className="project-back">
              ← Voir le projet Conso mobile pour YouPrice
            </Link>
          </div>
        </div>
      </main>
      <style jsx>{`
        .content-block h2 {
          scroll-margin-top: 7rem;
        }
        .content-block h2:not(:first-child) {
          margin-top: 2rem;
        }
        .content-block p + p {
          margin-top: 0.8rem;
        }
        .content-block p :global(a) {
          color: var(--green-dark);
          text-decoration: underline;
          text-underline-offset: 0.16em;
          overflow-wrap: anywhere;
        }
        .content-block :global(.project-back) {
          margin-top: 2rem;
        }
      `}</style>
    </>
  );
}
