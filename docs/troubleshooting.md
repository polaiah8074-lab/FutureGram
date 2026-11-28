# FutureGram troubleshooting guide

For every failure, collect logs and events, determine the affected component, apply the smallest corrective action, and verify recovery.

## Pod Pending

Inspect `kubectl describe pod` and `kubectl get events`. Check insufficient CPU/memory, a missing node selector, PVC binding, taints, or quota. Correct capacity or scheduling configuration and verify scheduling.

## CrashLoopBackOff

Run `kubectl logs pod --previous` and inspect startup/health probe settings. Correct the application command, environment, permissions, or probe timing.

## ImagePullBackOff

Verify the image name/tag, registry DNS, registry secret, and pull permissions. Test the pull from a node and correct the reference or authentication.

## Service unavailable

Compare Service selectors with Pod labels. Verify endpoints with `kubectl get endpointslices`. Confirm target and container ports.

## Ingress 503

Check Ingress class/controller, host rule, backend Service, endpoints, readiness, and network policies.

## OOMKilled

Inspect the previous container logs and `kubectl describe pod`. Increase memory limits only after checking application memory use; optimize leaks before scaling.

## HPA not scaling

Verify Metrics Server, CPU requests, the HPA status, and load generation. Inspect conditions and events.

## PVC Pending

Confirm the StorageClass, provisioner, capacity, access mode, and volume zone. Apply a valid StorageClass or reclaim capacity.

## DNS failure

Test resolution from a temporary Pod: `kubectl run dns --image=busybox:1.36 --restart=Never -- nslookup kube-dns.kube-system.svc.cluster.local`. Check CoreDNS and network policies.

## NetworkPolicy blocking traffic

Review ingress and egress selectors, namespace labels, ports, and the CNI. Temporarily isolate the policy and reapply it after each targeted correction.

## RBAC denied

Run `kubectl auth can-i --as serviceaccount/futuregram-dev/futuregram-deployer get deployments -n futuregram-dev`. Correct Role/RoleBinding subjects and namespace scope.

## Jenkins failure

Read the failed stage and console log. Correct credentials, Docker, Helm, Kubernetes, or test inputs. Do not advance to production until a clean rerun passes.

## Helm deployment failure

Run `helm lint`, `helm template`, and `helm status`. Inspect rendered resources and release history, then repair the values or chart.

## Failed application release

Check `kubectl rollout history deployment/futuregram` and `helm history futuregram`. Roll back with `kubectl rollout undo` or `helm rollback futuregram <revision>`, then verify readiness.
