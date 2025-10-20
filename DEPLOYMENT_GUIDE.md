# 🚀 Guía de Deployment - Pawdar

## 📦 Componentes del Proyecto

Tu proyecto Firebase tiene **4 componentes principales**:

1. **App Hosting** (Angular SSR) - Cloud Run
2. **Cloud Functions** - Backend serverless
3. **Data Connect** - GraphQL + Cloud SQL
4. **Realtime Database** - Rules + estructura

---

## ⚠️ IMPORTANTE: `firebase deploy` vs Deploy Específico

### ❌ **`firebase deploy` (sin flags)**

Despliega **SOLO** lo que está configurado en `firebase.json`:

```bash
firebase deploy
```

**Despliega:**
- ✅ Cloud Functions (`functions/`)
- ✅ Realtime Database Rules (`database.rules.json`)
- ✅ Storage Rules (`storage.rules`)
- ✅ Data Connect (`dataconnect/`)

**NO despliega:**
- ❌ App Hosting (Angular SSR)

---

## 🎯 Deploy por Componente

### 1️⃣ **Solo Cloud Functions**

```bash
firebase deploy --only functions
```

**Despliega:**
- ✅ Todas las functions en `functions/src/`
- ✅ Ejecuta `predeploy`: lint + build automático
- ✅ Incluye la nueva `dailyNotificationsCleanup`

**Tiempo estimado:** ~2-3 minutos

**Cuándo usarlo:**
- Cambios solo en Cloud Functions
- Testing de una función específica
- Rollback rápido de functions

---

### 2️⃣ **Solo Data Connect**

```bash
firebase deploy --only dataconnect
```

**Despliega:**
- ✅ Schema GraphQL (`dataconnect/schema/`)
- ✅ Queries (`dataconnect/connector/queries.gql`)
- ✅ Mutations (`dataconnect/connector/mutations.gql`)
- ✅ Actualiza Cloud SQL

**Tiempo estimado:** ~1-2 minutos

**Cuándo usarlo:**
- Cambios en queries/mutations GraphQL
- Actualizaciones del schema
- Agregar nuevos tipos

**⚠️ Nota:** Cambios en el schema pueden requerir migraciones SQL

---

### 3️⃣ **Solo Realtime Database Rules**

```bash
firebase deploy --only database
```

**Despliega:**
- ✅ `database.rules.json`

**Tiempo estimado:** ~10 segundos

**Cuándo usarlo:**
- Cambios en seguridad de Realtime DB
- Actualizaciones de permisos

---

### 4️⃣ **Solo Storage Rules**

```bash
firebase deploy --only storage
```

**Despliega:**
- ✅ `storage.rules`

**Tiempo estimado:** ~10 segundos

---

### 5️⃣ **App Hosting (Angular SSR)**

**⚠️ DIFERENTE:** App Hosting **NO usa `firebase deploy`**

#### Opción A: Deploy desde GitHub Actions (Recomendado)

```bash
# 1. Push a GitHub
git add .
git commit -m "feat: add notifications cleanup"
git push origin main

# 2. Firebase lo despliega automáticamente
# Ver progreso en: Firebase Console > App Hosting
```

**Ventajas:**
- ✅ CI/CD automático
- ✅ Rollback fácil desde consola
- ✅ Preview deployments en PRs

#### Opción B: Deploy Manual desde CLI

```bash
# No documentado oficialmente, pero puedes hacerlo desde Firebase Console
# App Hosting > Rollouts > "Create new rollout"
```

**Tiempo estimado:** ~5-10 minutos

**Cuándo usarlo:**
- Cambios en el frontend Angular
- Actualizaciones de componentes
- Cambios en SSR

---

## 🎯 Estrategias de Deploy Comunes

### Deploy Completo (Backend Only)

```bash
# Despliega: Functions + DataConnect + Rules
firebase deploy
```

**Tiempo estimado:** ~3-4 minutos

**Cuándo usarlo:**
- Release completo de backend
- Múltiples cambios coordinados
- Deploy después de merge a main

---

### Deploy Solo Notificaciones (Tu caso actual)

```bash
# 1. Deploy queries/mutations de DataConnect
firebase deploy --only dataconnect

# 2. Deploy Cloud Function de limpieza
firebase deploy --only functions:dailyNotificationsCleanup
```

**Tiempo estimado:** ~2-3 minutos

**Beneficio:** Deploy quirúrgico, sin afectar otras functions

---

### Deploy Incremental (Recomendado para Desarrollo)

```bash
# Paso 1: Deploy DataConnect (schema + queries)
firebase deploy --only dataconnect

# Paso 2: Deploy solo la nueva función
firebase deploy --only functions:dailyNotificationsCleanup

# Paso 3: Verificar logs
firebase functions:log --only dailyNotificationsCleanup --limit 10
```

---

## 📋 Checklist Pre-Deploy

### Antes de `firebase deploy --only functions`

- [ ] ✅ Código compilado localmente sin errores
  ```bash
  cd functions && npm run build
  ```

- [ ] ✅ Tests pasando
  ```bash
  cd functions && npm test
  ```

- [ ] ✅ Probado en emulador
  ```bash
  npm run emulators
  ```

- [ ] ✅ Tipos de DataConnect actualizados
  ```bash
  firebase dataconnect:sdk:generate
  ```

### Antes de `firebase deploy --only dataconnect`

- [ ] ✅ Schema válido
  ```bash
  # Probar en emulador primero
  npm run emulators
  ```

- [ ] ✅ Queries/Mutations testeadas
  - Usar Firebase Console > Data Connect > Playground

- [ ] ⚠️ Migraciones SQL necesarias?
  - Cambios de schema pueden requerir `ALTER TABLE`

### Antes de Push a GitHub (App Hosting)

- [ ] ✅ Build SSR funciona
  ```bash
  npm run build
  ```

- [ ] ✅ Server funciona localmente
  ```bash
  npm run serve:ssr:pawdar
  ```

- [ ] ✅ E2E tests pasando
  ```bash
  npm run e2e:ci
  ```

---

## 🔍 Verificar Deploy

### Verificar Functions

```bash
# Listar functions desplegadas
firebase functions:list

# Ver logs en tiempo real
firebase functions:log --only dailyNotificationsCleanup

# Invocar manualmente (testing)
firebase functions:shell
> dailyNotificationsCleanup()
```

### Verificar Data Connect

```bash
# Ver estado
firebase dataconnect:services:list

# Probar queries en console
# Firebase Console > Data Connect > Playground
```

### Verificar App Hosting

```bash
# Ver rollouts
# Firebase Console > App Hosting > Rollouts

# Ver logs
# Firebase Console > App Hosting > Logs
```

---

## 🚨 Rollback

### Rollback de Functions

```bash
# Ver versiones anteriores
gcloud functions list

# Rollback a versión específica
firebase functions:delete dailyNotificationsCleanup
firebase deploy --only functions:dailyNotificationsCleanup
```

### Rollback de Data Connect

```bash
# Revertir cambios en git
git revert <commit-hash>

# Re-deploy
firebase deploy --only dataconnect
```

### Rollback de App Hosting

```bash
# Firebase Console > App Hosting > Rollouts
# Click en versión anterior > "Rollback to this version"
```

---

## 💰 Estimación de Costos por Deploy

### Cloud Functions Deploy
- **Tiempo:** ~2-3 min
- **Costo:** $0 (dentro del free tier)

### Data Connect Deploy
- **Tiempo:** ~1-2 min
- **Costo:** $0 (sin cambios de schema costosos)

### App Hosting Deploy
- **Tiempo:** ~5-10 min
- **Costo:** $0 (free tier: 1 GB-hora/día)

**Total estimado por deploy completo:** **$0** (dentro del free tier)

---

## 📝 Resumen Rápido

| Comando | Despliega | Tiempo | Cuándo usar |
|---------|-----------|--------|-------------|
| `firebase deploy` | Functions + DataConnect + Rules | ~3-4 min | Deploy completo backend |
| `firebase deploy --only functions` | Todas las functions | ~2-3 min | Solo cambios en functions |
| `firebase deploy --only functions:dailyNotificationsCleanup` | Una función específica | ~1 min | Testing de nueva función |
| `firebase deploy --only dataconnect` | Schema + Queries + Mutations | ~1-2 min | Cambios en GraphQL |
| `firebase deploy --only database` | Realtime DB Rules | ~10 seg | Cambios en permisos |
| `git push origin main` | App Hosting (Angular SSR) | ~5-10 min | Frontend changes |

---

## 🎯 Para Tu Caso Actual (Limpieza de Notificaciones)

### Deploy Recomendado

```bash
# 1. Deploy queries/mutations
firebase deploy --only dataconnect

# 2. Deploy función de limpieza
firebase deploy --only functions:dailyNotificationsCleanup

# 3. Verificar
firebase functions:log --only dailyNotificationsCleanup --limit 50
```

**No necesitas:**
- ❌ Deploy de App Hosting (no hay cambios frontend)
- ❌ Deploy de otras functions (solo la nueva)
- ❌ Deploy de database rules (ya están)

**Tiempo total:** ~2 minutos ⚡

---

## ⚡ Deploy Rápido (Para Emergencias)

```bash
# Deploy solo lo mínimo necesario
firebase deploy --only functions:dailyNotificationsCleanup,dataconnect

# Verificar inmediatamente
firebase functions:log --only dailyNotificationsCleanup --limit 10
```

---

**✅ Documentación completa de deploy!** 🚀

¿Quieres hacer el deploy ahora de la función de limpieza?
