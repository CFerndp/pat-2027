package edu.comillas.icai.gitt.pat.spring.mvc.tasks;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

@Component
public class ScheduledTasks {
    private static final Logger logger = LoggerFactory.getLogger(ScheduledTasks.class);

    private final RestClient httpClient;
    private Integer currentXkcd;

    public ScheduledTasks(RestClient httpClient) {
        this.httpClient = httpClient;
    }

    @Scheduled(fixedRate = 300000)
    public void fixedRate() {
        try {
            XkcdDto xkcd = httpClient.get()
                    .uri("https://xkcd.com/info.0.json")
                    .retrieve()
                    .body(XkcdDto.class);
            if (currentXkcd == null || !currentXkcd.equals(xkcd.num())) {
                logger.info("XKCD: {} - {}", xkcd.title(), xkcd.alt());
                currentXkcd = xkcd.num();
            } else {
                logger.debug("XKCD: sin actualizar");
            }
        } catch (RestClientResponseException e) {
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
