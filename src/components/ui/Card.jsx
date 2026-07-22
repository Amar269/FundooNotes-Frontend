import { Paper } from "@mui/material";

const Card = ({ children }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 470,

        p: 5,

        borderRadius: "28px",

        background: "rgba(255,255,255,0.78)",

        backdropFilter: "blur(24px)",

        WebkitBackdropFilter: "blur(24px)",

        border: "1px solid rgba(255,255,255,0.45)",

        boxShadow: `
          0 20px 60px rgba(0,0,0,.08),
          0 8px 24px rgba(30,94,255,.10)
        `,

        transition: "all .45s cubic-bezier(.22,1,.36,1)",

        "&:hover": {
                    transform: "translateY(-8px) scale(1.01)",

                    border: "1px solid rgba(30,94,255,.35)",

                    boxShadow: `
                      0 35px 90px rgba(0,0,0,.15),
                      0 0 30px rgba(30,94,255,.18),
                      0 0 80px rgba(30,94,255,.10)
                    `,
                  },
                        }}
    
    > {children}
    </Paper>
  );
};

export default Card;