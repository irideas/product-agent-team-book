---- MODULE VersionedReadingRace ----
\* Original intentionally flawed model. The split Select/Attach permits a
\* stale reference. This is a teaching counterexample, not deployed code.
CONSTANTS Revisions, Readers, First, None
ASSUME /\ First \in Revisions
       /\ None \notin Revisions
VARIABLES current, retained, issued, binding, selected
vars == <<current, retained, issued, binding, selected>>

Init == /\ current = First
        /\ retained = {First}
        /\ issued = {First}
        /\ binding = [r \in Readers |-> None]
        /\ selected = [r \in Readers |-> None]

Publish(v) == /\ v \in Revisions \ issued
              /\ current' = v
              /\ retained' = retained \cup {v}
              /\ issued' = issued \cup {v}
              /\ UNCHANGED <<binding, selected>>

Select(r) == /\ binding[r] = None
             /\ selected[r] = None
             /\ current \in retained
             /\ selected' = [selected EXCEPT ![r] = current]
             /\ UNCHANGED <<current, retained, issued, binding>>

\* BUG: no check that the previously selected data is still retained.
\* Selection has not acquired any protection recognized by Collect.
Attach(r) == /\ binding[r] = None
             /\ selected[r] # None
             /\ binding' = [binding EXCEPT ![r] = selected[r]]
             /\ selected' = [selected EXCEPT ![r] = None]
             /\ UNCHANGED <<current, retained, issued>>

CancelSelection(r) == /\ selected[r] # None
                      /\ selected' = [selected EXCEPT ![r] = None]
                      /\ UNCHANGED <<current, retained, issued, binding>>

End(r) == /\ binding[r] # None
          /\ binding' = [binding EXCEPT ![r] = None]
          /\ UNCHANGED <<current, retained, issued, selected>>

Collect(v) == /\ v \in retained
              /\ v # current
              /\ \A r \in Readers : binding[r] # v
              /\ retained' = retained \ {v}
              /\ UNCHANGED <<current, issued, binding, selected>>

Next == \/ \E v \in Revisions : Publish(v)
        \/ \E r \in Readers : Select(r)
        \/ \E r \in Readers : Attach(r)
        \/ \E r \in Readers : CancelSelection(r)
        \/ \E r \in Readers : End(r)
        \/ \E v \in Revisions : Collect(v)

TypeOK == /\ current \in Revisions
          /\ retained \subseteq issued
          /\ issued \subseteq Revisions
          /\ binding \in [Readers -> (Revisions \cup {None})]
          /\ selected \in [Readers -> (Revisions \cup {None})]
          /\ \A r \in Readers :
             (binding[r] # None => selected[r] = None)

CurrentRetained == current \in retained
ActiveRetained == \A r \in Readers :
                  binding[r] # None => binding[r] \in retained
StableBinding == \A r \in Readers :
                (binding[r] # None /\ binding'[r] # None)
                => binding'[r] = binding[r]

Spec == Init /\ [][Next]_vars
StableBehavior == [][StableBinding]_vars
====
