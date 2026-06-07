
# 1 ¿Qué cuellos de botella identificaste?

se deberia revisar: 
Network latency
Rate limiting (429)
API external dependency
High response times under heavy load


# 2 ¿Cómo interpretaste los resultados?

Las métricas más importantes fueron:

P95 Response Time
Error Rate
Throughput
Requests per second

Porque representan la experiencia real del usuario y la estabilidad del servicio.

# 3 ¿Qué mejoras propondrías?
CDN
Caching
Horizontal Scaling
Database Optimization
Connection Pooling


# 4¿Cómo integrarías esto en CI/CD?
Ejecutar Load Test en cada release
Ejecutar Stress Test nocturno
Fallar pipeline si:
P95 > 1000 ms
Error Rate > 1%

# 5 Herramientas adicionales


Grafana
Prometheus
Datadog
New Relic
Dynatrace


