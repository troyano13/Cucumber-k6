@Performance
Feature: Pruebas de performance para endpoints
  Como QA especializado en pruebas de performance
  Quiero validar tiempos de respuesta, concurrencia y consistencia
  Para garantizar la calidad del servicio



  Scenario Outline: Validar tiempo de respuesta de distintos endpoints
    Given que tengo el endpoint "<endpoint>" con método "<metodo>" y status "<status>" y campo esperado "<campo>"
    When ejecuto el test "<script>" con <vus> usuario y <iter> iteraciones
    Then la API debe responder en menos de "<segundos>" de tiempo
    @ResponseTime  @Backend @Regresiva
    Examples:
      | script | vus | iter | endpoint | metodo | status | campo | segundos |
      | k6/backend/load/response_time.k6.js | 1   | 5    | https://test_endPoint/ | POST   | 200    | trips | 15       |

    @Concurrency @Backend @Regresiva 
    Examples:
      | script                                     | vus | iter | endpoint               | metodo | status | campo | segundos |
      | k6/backend/load/concurrency.k6.js | 1   | 3    | https://test_endPoint/ | POST   | 200    | trips | 5        |
      | k6/backend/load/concurrency.k6.js | 3   | 6    | https://test_endPoint/ | POST   | 200    | trips | 5        |
      | k6/backend/load/concurrency.k6.js | 6   | 10   | https://test_endPoint/ | POST   | 200    | trips | 5        |
      | k6/backend/load/concurrency.k6.js | 8   | 20   | https://test_endPoint/ | POST   | 200    | trips | 8        |
      | k6/backend/load/concurrency.k6.js | 12  | 25   | https://test_endPoint/ | POST   | 200    | trips | 10       |

    @Consistency @Backend @Regresiva
    Examples:
      | script                                     | vus | iter | endpoint               | metodo | status | campo | segundos |
      | k6/backend/load/consistency.k6.js | 1   | 100  | https://test_endPoint/ | POST   | 200    | trips | 10       |



