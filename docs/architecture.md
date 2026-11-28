# FutureGram architecture

```text
Developer -> Feature Branch -> Pull Request -> Main
                                            |
                                            v
                                         Jenkins
                                  Checkout / Validate
                                 Build / Test / Docker
                                            |
                                            v
                                      Registry
                                            |
                                            v
                                 Helm / Kubernetes
                                            |
                                  +---------+---------+
                                  |                   |
                                  v                   v
                              Deployment          ConfigMap
                                  |                   |
                              ReplicaSet              Secret
                                  |
                                  v
                                Pods
                                  |
                              Service
                                  |
                               Ingress
                                  |
                                Users

Monitoring: Prometheus + Grafana
Security: RBAC + NetworkPolicy + Secrets
Scaling: HPA + resource requests/limits
Recovery: rolling updates + Helm/Kubernetes rollback
```

## Components

- The Node.js application is stateless. Production may add a PostgreSQL database or an external identity provider.
- Docker packages the application and applies a non-root runtime user.
- Jenkins produces immutable, versioned images and deploys approved versions through Helm.
- Namespaces separate development, testing, production, and monitoring.
- The Deployment controls rollout and self-healing. The ReplicaSet is created and maintained by the Deployment.
- The Service provides stable ClusterIP networking; Ingress provides external HTTP routing.
- Prometheus scrapes workloads and rules; Grafana visualizes availability and resource health.

## Storage

The demo application's posts are in memory. If persistent profiles or posts are added, use a PostgreSQL StatefulSet or managed database, a StorageClass-backed PVC for node-local state, and regular encrypted backups.
