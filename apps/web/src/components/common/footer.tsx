import {
  Box,
  type BoxProps,
  Container,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import type React from "react";
import { LogoSign } from "@/components/common/logo-sign";
import { env } from "@/env";
import { GithubLogo } from "@/images/Github";
import { HumaNumLogo } from "@/images/HumaNum";
import { OpenEditionLogo } from "@/images/OpenEdition";
import { getQuiztrUrl } from "@/lib/quiztr";

type FooterProps = BoxProps & {
  /** Set on celluloid.huma-num.fr and in local dev, see lib/developer-credit.ts */
  showDeveloperCredit?: boolean;
};

export const Footer: React.FC<FooterProps> = ({
  showDeveloperCredit = false,
  ...props
}) => {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <Box
      sx={{
        backgroundColor: "primary.main",
      }}
      component={"footer"}
      {...props}
    >
      <Container sx={{ padding: { xs: 5, lg: 5 } }} maxWidth="lg">
        <Grid container spacing={4}>
          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
          >
            <Stack>
              <Link
                href="/terms-and-conditions"
                className="text-white"
                variant="body2"
              >
                {t("footer.termsAndConditions")}
              </Link>
              <Link href="/legal-notice" className="text-white" variant="body2">
                {t("footer.legalNotice")}
              </Link>
              <Stack
                direction={"row"}
                spacing={1}
                sx={{
                  marginTop: 2,
                }}
              >
                <Box
                  sx={{
                    width: 24,
                  }}
                >
                  <a
                    href="https://github.com/celluloid-camp"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GithubLogo />
                  </a>
                </Box>
                <Box
                  sx={{
                    width: 20,
                  }}
                >
                  <a
                    href="https://canevas.hypotheses.org/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <OpenEditionLogo />
                  </a>
                </Box>
                <Box
                  sx={{
                    width: 24,
                  }}
                >
                  <a
                    href="https://huma-num.fr/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <HumaNumLogo />
                  </a>
                </Box>
              </Stack>
            </Stack>
          </Grid>
          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
          >
            <Box
              sx={{
                flexDirection: "column",
                alignItems: { lg: "flex-end", sm: "center" },
                display: "flex",
              }}
            >
              <Box sx={{ width: 100 }}>
                <LogoSign />
              </Box>
              <Typography
                variant="body2"
                gutterBottom={true}
                className="text-white"
                sx={{
                  textAlign: { lg: "left", sm: "center" },
                }}
              >
                {t.rich("footer.copyright", {
                  link: (chunks) => (
                    <Link
                      href="https://creativecommons.org/licenses/by-nc/2.0/fr/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-white"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </Typography>
              {showDeveloperCredit ? (
                <Typography
                  variant="body2"
                  gutterBottom={true}
                  className="text-white"
                  sx={{
                    textAlign: { lg: "left", sm: "center" },
                  }}
                >
                  {t.rich("footer.developerCredit", {
                    quiztr: (chunks) => (
                      <Link
                        href={getQuiztrUrl(locale)}
                        target="_blank"
                        rel="noopener"
                        className="text-white"
                      >
                        {chunks}
                      </Link>
                    ),
                  })}
                </Typography>
              ) : null}
              <Typography variant="body2" className="text-white">
                {env.NEXT_PUBLIC_VERSION} - {env.NEXT_PUBLIC_STAGE}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
