# AuthHub

Application Node.js utilisant le framework Express, avec authentification, gestion des accès et pages protégées.

## Rouler l'app
``` bash
npm install
npm run dev
```

UI accessible à `http://localhost:3000`

## Model

```mermaid
erDiagram
    ROLE ||--o{ USER : a_role_has
    USER ||--o{ PASSWORD_HISTORY : has
    USER ||--o{ LOGIN_LOG : performed

    ROLE {
        int id PK
        varchar name UK "e.g., Administrateur, Préposé aux clients résidentiels"
    }

    USER {
        int id PK
        varchar username UK
        varchar password_hash
        varchar salt
        int role_id FK "Lien vers la table ROLE"
        varchar email
        varchar first_name
        varchar last_name
        datetime created_at
        int failed_attempts "Pour le blocage d'accès"
        datetime lock_until "Date de fin de blocage"
    }

    PASSWORD_HISTORY {
        int id PK
        int user_id FK "Lien vers l'USER"
        varchar password_hash
        datetime change_date
    }

    LOGIN_LOG {
        int id PK
        int user_id FK "Lien vers l'USER (peut être NULL pour échec)"
        varchar log_type "LOGIN_SUCCESS, LOGIN_FAILURE, PASSWORD_CHANGE, SECURITY_CONFIG_UPDATE"
        varchar username_attempted "Identifiant tenté"
        datetime attempt_date
        boolean success "True/False"
        varchar ip_address
        text details "Description détaillée (e.g., pour les changements de sécurité)"
    }
```
