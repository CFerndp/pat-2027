package edu.comillas.icai.gitt.pat.spring.mvc.tasks;

import edu.comillas.icai.gitt.pat.spring.mvc.rest.CounterDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

@Component
public class ScheduledTasks {
    private Logger logger = LoggerFactory.getLogger(getClass());

    private Integer currentXkcd;

    @Autowired
    private RestTemplate httpClient;

    @Scheduled(fixedRate = 300000)
    public void fixedRate() {
        try {
            ResponseEntity<XkcdDto> response = httpClient.exchange(
                    "https://xkcd.com/info.0.json", HttpMethod.GET,
                    HttpEntity.EMPTY,
                    XkcdDto.class
            );
            if (currentXkcd == null || !currentXkcd.equals(response.getBody().num())) {
                logger.info("XKCD: {} - {}", response.getBody().title(), response.getBody().alt());
                currentXkcd = response.getBody().num();
            } else {
                logger.debug("XKCD: sin actualizar");
            }
        } catch (HttpStatusCodeException e) {
            logger.error("Error {} en la respuesta del API", e.getStatusCode());
        } catch (Exception e) {
            logger.error("Error inesperado en la llamada del API", e);
        }
    }

    @Scheduled(cron = "0 * * * * *")
    public void cronExpression() {
        logger.info("Me ejecuto cuando empieza un nuevo minuto");
    }
}
